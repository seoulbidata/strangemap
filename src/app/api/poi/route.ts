import { NextResponse } from "next/server";
import { readFileSync } from "fs";
import path from "path";
import { normalizeCategory, type CultureCategory } from "@/lib/cultureCategories";
import type { SpotCategory, BestTime } from "@/lib/spotCategories";

export interface POIItem {
  id: string;
  name: string;
  category: string;
  normalizedCategory?: CultureCategory;
  /** 서울명소 유형 (source === "spot"일 때) */
  spotCategory?: SpotCategory;
  /** 명소를 즐기기 좋은 시간대 (source === "spot"일 때) */
  bestTime?: BestTime;
  source: "culture" | "spot" | "theme_course";
  lat: number;
  lng: number;
  place: string;
  date?: string;
  endDate?: string;
  fee: string;
  thumbnail?: string;
  link?: string;
  operating_time?: string;
  subway?: string;
  tel?: string;
  bus?: string;
  parking?: string;
  viewpoint?: string[];
  /** 테마코스 경유지 큐레이션 (source === "theme_course"일 때) — AI 소개 프롬프트에 전달 */
  courseCtx?: {
    courseTitle: string;
    stopDescription: string;
    stopTip?: string;
    bestTime?: string;
    duration?: string;
  };
}

function isEventPassed(endDateStr: string, proTimeStr?: string): boolean {
  if (!endDateStr) return false;

  const now = new Date();
  const kstOffset = 9 * 60 * 60 * 1000;
  const kstTime = new Date(now.getTime() + kstOffset);

  const currentYear = kstTime.getUTCFullYear();
  const currentMonth = kstTime.getUTCMonth() + 1;
  const currentDate = kstTime.getUTCDate();
  const currentHour = kstTime.getUTCHours();
  const currentMin = kstTime.getUTCMinutes();

  const datePart = endDateStr.slice(0, 10);
  const [endYear, endMonth, endDay] = datePart.split("-").map(Number);

  if (!endYear || !endMonth || !endDay) return false;

  if (endYear < currentYear) return true;
  if (endYear > currentYear) return false;
  if (endMonth < currentMonth) return true;
  if (endMonth > currentMonth) return false;
  if (endDay < currentDate) return true;
  if (endDay > currentDate) return false;

  if (endDay === currentDate) {
    if (!proTimeStr) return false;

    const timeMatches = [...proTimeStr.matchAll(/(\d{1,2}):(\d{2})/g)];
    let endHour = 23;
    let endMin = 59;

    if (timeMatches.length > 0) {
      const lastMatch = timeMatches[timeMatches.length - 1];
      endHour = parseInt(lastMatch[1], 10);
      endMin = parseInt(lastMatch[2], 10);
    } else {
      const hourMatches = [...proTimeStr.matchAll(/(\d{1,2})\s*시/g)];
      if (hourMatches.length > 0) {
        const lastMatch = hourMatches[hourMatches.length - 1];
        endHour = parseInt(lastMatch[1], 10);
        endMin = 0;
      }
    }

    if (currentHour > endHour) return true;
    if (currentHour === endHour && currentMin > endMin) return true;
  }

  return false;
}

export async function GET() {
  const apiKey = process.env.SEOUL_API_KEY;
  const url = `http://openapi.seoul.go.kr:8088/${apiKey}/json/culturalEventInfo/1/500/`;

  const res = await fetch(url, { next: { revalidate: 3600 } });
  const data = await res.json();
  const rows = data?.culturalEventInfo?.row ?? [];

  const culturePOIs: POIItem[] = rows
    .filter((r: any) => {
      if (!r.LAT || !r.LOT || parseFloat(r.LAT) === 0) return false;
      if (isEventPassed(r.END_DATE, r.PRO_TIME)) return false;
      return true;
    })
    .map((r: any) => ({
      id: "culture_" + r.TITLE + r.STRTDATE,
      name: r.TITLE,
      category: r.CODENAME,
      normalizedCategory: normalizeCategory(r.CODENAME),
      source: "culture" as const,
      lat: parseFloat(r.LAT),
      lng: parseFloat(r.LOT),
      place: r.PLACE,
      date: r.DATE,
      endDate: r.END_DATE ? r.END_DATE.slice(0, 10) : undefined,
      fee: r.USE_FEE || "무료",
      thumbnail: r.MAIN_IMG,
      link: r.HMPG_ADDR,
      operating_time: r.PRO_TIME || undefined,
    }));

  const spotPath = path.join(process.cwd(), "public/data/seoulSpots.json");
  const spotRaw = JSON.parse(readFileSync(spotPath, "utf-8"));
  const spotPOIs: POIItem[] = spotRaw.map((r: any) => ({
    id: "spot_" + r.id,
    name: r.name,
    category: r.category,
    spotCategory: r.spotCategory,
    bestTime: r.bestTime,
    source: "spot" as const,
    lat: r.lat,
    lng: r.lng,
    place: r.place,
    fee: r.fee || "무료",
    link: r.url,
    operating_time: r.operating_time,
    subway: r.subway,
    tel: r.tel || undefined,
    bus: r.bus || undefined,
    parking: r.parking || undefined,
    thumbnail: r.thumb || r.image || null,
    viewpoint: r.viewpoint || undefined,
  }));

  return NextResponse.json({ pois: [...culturePOIs, ...spotPOIs] });
}