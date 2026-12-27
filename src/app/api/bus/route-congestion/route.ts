import { NextRequest, NextResponse } from "next/server";

const ROUTE_CONGESTION_KEY = process.env.ROUTE_CONGESTION_KEY ?? "";
const API_BASE = "http://apis.data.go.kr/1613000";
const SEOUL_CTPV_CD = "11";
/** 서울 정류장 ID 는 "1" + 구 순번 2자리 + 일련번호. 순번(00=종로 … 24=강동)대로 시군구코드를 둔다. */
const SEOUL_SGG_CODES = [
  "11110", "11140", "11170", "11200", "11215", "11230", "11260", "11290", "11305",
  "11320", "11350", "11380", "11410", "11440", "11470", "11500", "11530", "11545",
  "11560", "11590", "11620", "11650", "11680", "11710", "11740",
];

const cache = new Map<string, { ts: number; body: unknown }>();
const CACHE_TTL_MS = 6 * 60 * 60 * 1000;

function scoreLabel(score: number) {
  if (score <= 25) return { label: "원활", color: "#2563eb" };
  if (score <= 50) return { label: "보통", color: "#16a34a" };
  if (score <= 75) return { label: "약간 혼잡", color: "#f97316" };
  if (score <= 100) return { label: "혼잡", color: "#dc2626" };
  return { label: "매우 혼잡", color: "#991b1b" };
}

function kstNow() {
  return new Date(Date.now() + 9 * 60 * 60 * 1000);
}

function ymd(date: Date) {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, "0");
  const d = String(date.getUTCDate()).padStart(2, "0");
  return `${y}${m}${d}`;
}

/** 이 API 는 매달 1일자 데이터만 제공한다. 최근 달부터 조회한다. */
function monthStartCandidates() {
  const now = kstNow();
  return [0, 1, 2].map((i) => ymd(new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - i, 1))));
}

function currentTimeZone() {
  const hour = kstNow().getUTCHours();
  return String(hour === 0 ? 24 : hour).padStart(2, "0");
}

type Row = Record<string, string | number>;

async function fetchRows(service: string, params: Record<string, string>): Promise<{ rows: Row[]; total: number }> {
  const search = new URLSearchParams({
    serviceKey: ROUTE_CONGESTION_KEY,
    pageNo: "1",
    numOfRows: "1000",
    dataType: "JSON",
    ...params,
  });
  const res = await fetch(`${API_BASE}/${service}?${search}`, {
    headers: { Accept: "application/json", "User-Agent": "Mozilla/5.0" },
    next: { revalidate: 60 * 60 * 6 },
  });
  if (!res.ok) throw new Error(`${service} HTTP ${res.status}`);

  const data = await res.json();
  const errorCode = data?.Error?.code;
  if (errorCode === "50") return { rows: [], total: 0 }; // NO_DATA_FOUND
  if (errorCode) throw new Error(`${service} ${data.Error.message}`);

  const body = data?.Response?.body;
  const item = body?.items?.item;
  const rows: Row[] = !item ? [] : Array.isArray(item) ? item : [item];
  return { rows, total: Number(body?.totalCount) || rows.length };
}

function normalizeRouteName(value: unknown) {
  return String(value ?? "").replace(/\s+/g, "").replace(/번$/, "").toUpperCase();
}

const routeIdsCache = new Map<string, { ts: number; ids: Map<string, string[]> }>();

/** 국토부 노선 ID 는 서울시 busRouteId 와 체계가 달라서 노선 번호로 찾는다. */
async function fetchRouteIds(oprYmd: string) {
  const cached = routeIdsCache.get(oprYmd);
  if (cached && Date.now() - cached.ts < CACHE_TTL_MS) return cached.ids;

  const ids = new Map<string, string[]>();
  for (let page = 1; page <= 10; page++) {
    const { rows, total } = await fetchRows("BusRoute/getBusRoute", {
      pageNo: String(page),
      opr_ymd: oprYmd,
      ctpv_cd: SEOUL_CTPV_CD,
    });
    for (const row of rows) {
      const id = String(row.rte_id ?? "");
      if (!id) continue;
      for (const name of new Set([normalizeRouteName(row.rte_no), normalizeRouteName(row.rte_nm)])) {
        if (!name) continue;
        const list = ids.get(name) ?? [];
        if (!list.includes(id)) ids.set(name, [...list, id]);
      }
    }
    if (!rows.length || page * 1000 >= total) break;
  }
  if (ids.size) routeIdsCache.set(oprYmd, { ts: Date.now(), ids });
  return ids;
}

function districtFromStationId(stationId: string) {
  const match = /^1(\d{2})\d{6}$/.exec(stationId);
  return match ? SEOUL_SGG_CODES[Number(match[1])] : undefined;
}

function pickScore(items: Row[], preferredTzon: string) {
  const exact = items.filter((item) => String(item.tzon).padStart(2, "0") === preferredTzon);
  const scores = exact
    .map((item) => Number(item.cgst))
    .filter((v) => Number.isFinite(v) && v >= 0);
  if (!scores.length) return null;
  return Math.round(scores.reduce((sum, v) => sum + v, 0) / scores.length);
}

export async function GET(request: NextRequest) {
  const p = request.nextUrl.searchParams;
  const routeName = normalizeRouteName(p.get("routeName"));
  const stationId = p.get("stationId")?.trim() ?? "";
  const tzon = p.get("tzon")?.trim().padStart(2, "0") || currentTimeZone();

  if (!routeName || !stationId) {
    return NextResponse.json({ error: "Missing routeName/stationId" }, { status: 400 });
  }
  if (!ROUTE_CONGESTION_KEY) return NextResponse.json({ status: "NO_KEY" });

  // 노선을 특정하지 못하면 구 평균으로 대신하지 않는다 — 다른 노선의 값이 섞여 오해를 준다.
  const sggCd = districtFromStationId(stationId);
  if (!sggCd) return NextResponse.json({ status: "NO_DATA", routeName, stationId, tzon });

  const cacheKey = `${routeName}|${sggCd}|${tzon}`;
  const cached = cache.get(cacheKey);
  if (cached && Date.now() - cached.ts < CACHE_TTL_MS) {
    return NextResponse.json(cached.body);
  }

  try {
    for (const oprYmd of monthStartCandidates()) {
      const routeIds = (await fetchRouteIds(oprYmd)).get(routeName) ?? [];
      for (const routeId of routeIds) {
        const { rows } = await fetchRows("RouteCongestionLevel/getRouteCongestionLevel", {
          opr_ymd: oprYmd,
          ctpv_cd: SEOUL_CTPV_CD,
          sgg_cd: sggCd,
          rte_id: routeId,
        });
        const score = pickScore(rows, tzon);
        if (score == null) continue;
        const body = {
          status: "OK",
          source: "routeCongestionLevel-route",
          score,
          ...scoreLabel(score),
          oprYmd,
          tzon,
          sggCd,
          routeName,
          routeId,
          sampleCount: rows.length,
        };
        cache.set(cacheKey, { ts: Date.now(), body });
        return NextResponse.json(body);
      }
    }

    const body = { status: "NO_DATA", routeName, sggCd, tzon };
    cache.set(cacheKey, { ts: Date.now(), body });
    return NextResponse.json(body);
  } catch (e) {
    // fetch 오류 메시지에는 인증키가 든 URL 이 섞일 수 있어 응답에 넣지 않는다.
    console.error("route congestion lookup failed:", e instanceof Error ? e.message : "unknown");
    return NextResponse.json({ error: "ROUTE_CONGESTION_ERROR" }, { status: 502 });
  }
}
