"use client";

import type { CongestionData } from "@/app/api/places/congestion/route";
import { congestionLabel } from "@/i18n/enums";
import { useLocale } from "@/i18n/LocaleContext";
import { CONGESTION_SCALE } from "@/lib/placeCongestion";

interface Props {
  selected: { name: string; location?: string; data?: CongestionData } | null;
  boundariesError: boolean;
  onClose: () => void;
  onAskAI?: () => void;
  onSetDestination?: () => void;
}

export default function CongestionMapSummary({ selected, boundariesError, onClose, onAskAI, onSetDestination }: Props) {
  const { t, locale } = useLocale();
  const data = selected?.data;
  const level = data && CONGESTION_SCALE[data.level];
  const format = new Intl.NumberFormat(locale === "ko" ? "ko-KR" : "en-US");
  const estimates = [data?.ppltnMin, data?.ppltnMax].filter(
    (value): value is number => typeof value === "number" && Number.isFinite(value) && value > 0,
  );
  const range = [...new Set(estimates)].sort((a, b) => a - b).map(n => format.format(n)).join("–");

  return (
    <section
      aria-label={t("congestion.map.legend")}
      className={`map-glass-panel absolute rounded-xl border border-map-line p-3.5 shadow-md md:p-4 ${selected
        ? "bottom-[92px] left-1/2 z-[35] w-[calc(100%_-_40px)] max-w-[340px] -translate-x-1/2 md:bottom-6 md:z-20 md:w-[360px] md:max-w-[92vw]"
        : "inset-x-4 top-[108px] z-20 md:left-[404px] md:right-auto md:top-16 md:w-80"
      }`}
    >
      {selected ? (
        <div aria-live="polite">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="text-base font-bold leading-tight text-map-ink">{selected.name}</h3>
              {selected.location && <p className="mt-0.5 text-xs text-map-muted">{selected.location}</p>}
            </div>
            <button type="button" onClick={onClose} aria-label={t("common.close")} className="-mr-1 -mt-1 size-8 shrink-0 rounded-md text-map-secondary hover:bg-map-raised">
              <span aria-hidden="true">✕</span>
            </button>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="rounded-md px-2 py-0.5 text-xs font-bold" style={{ backgroundColor: level?.bg, color: level?.color }}>
              {level ? congestionLabel(level.label, locale) : t("now.noData")}
            </span>
            {range && <span className="text-xs tabular-nums text-map-secondary">{t("congestion.map.population", { count: range })}</span>}
          </div>
          {data?.updatedAt && <p className="mt-1.5 text-[11px] tabular-nums text-map-muted">{t("congestion.map.observedAt", { time: data.updatedAt })}</p>}
          {(onAskAI || onSetDestination) && (
            <div className="mt-2 flex items-center gap-2">
              {onAskAI && (
                <button type="button" onClick={onAskAI} className="min-h-9 flex-1 rounded-lg bg-map-ink px-2 text-xs font-semibold text-white transition-colors hover:bg-map-secondary">
                  {t("congestion.map.guide")}
                </button>
              )}
              {onSetDestination && (
                <button type="button" onClick={onSetDestination} className="min-h-9 flex-1 rounded-lg border border-map-line bg-white/50 px-2 text-xs font-semibold text-map-ink transition-colors hover:bg-map-raised">
                  {t("congestion.map.destination")}
                </button>
              )}
            </div>
          )}
        </div>
      ) : (
        <h2 className="text-sm font-bold text-map-ink">{t("congestion.map.legend")}</h2>
      )}
      <div className={selected ? "mt-2 border-t border-map-line pt-2" : "mt-2"}>
        {boundariesError ? (
          <p className="text-xs text-map-muted">{t("congestion.map.boundariesError")}</p>
        ) : (
          <>
            <ul className="grid grid-cols-4 gap-1">
              {Object.values(CONGESTION_SCALE).map(({ label, heatColor, haloColor }) => (
                <li key={label} className="min-w-0 text-[10px] font-medium leading-tight text-map-secondary">
                  <span aria-hidden="true" className="mb-1 block h-1.5 rounded-full" style={{ backgroundImage: `linear-gradient(90deg, ${haloColor}, ${heatColor})` }} />
                  {congestionLabel(label, locale)}
                </li>
              ))}
            </ul>
            <p className="mt-1.5 text-[11px] leading-snug text-map-muted">
              {t(selected ? "congestion.map.areaReading" : "congestion.map.selectArea")}
            </p>
          </>
        )}
        <a href="https://data.seoul.go.kr/dataList/OA-21778/A/1/datasetView.do" target="_blank" rel="noreferrer"
          className="mt-1 inline-block text-[10px] text-map-muted underline underline-offset-2">
          {t("now.source")}
        </a>
      </div>
    </section>
  );
}
