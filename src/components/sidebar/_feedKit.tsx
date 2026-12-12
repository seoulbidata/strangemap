"use client";

import type { ReactNode } from "react";

export function FeedShell({ children }: { children: ReactNode }) {
  return <div className="flex flex-col h-full">{children}</div>;
}

// ── 헤더 ────────────────────────────────────────────────────────────────────────
// 데스크톱에서만 노출(md:block hidden)되는 패널 제목 영역.
export function FeedHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="px-5 pt-6 pb-4 md:block hidden">
      <h2 className="text-[22px] font-bold text-map-ink leading-tight text-balance">{title}</h2>
      {subtitle && <p className="mt-1 text-sm leading-relaxed text-map-secondary">{subtitle}</p>}
    </div>
  );
}

// ── 필터 pill ────────────────────────────────────────────────────────────────────
export function FilterPills<T extends string>({
  options,
  value,
  onChange,
  renderLabel,
}: {
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
  /** 값은 한글 그대로 두고 표시 라벨만 바꿀 때(영문 모드) 사용 */
  renderLabel?: (v: T) => string;
}) {
  return (
    <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-1 px-1 pb-1">
      {options.map((opt) => {
        const active = value === opt;
        return (
          <button
            key={opt}
            onClick={() => onChange(opt)}
            aria-pressed={active}
            className={`shrink-0 min-h-9 px-3 rounded-lg border text-[13px] font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-map-accent ${
              active
                ? "bg-map-selected border-transparent text-map-accent"
                : "bg-white text-map-secondary border-map-line hover:bg-map-raised"
            }`}
          >
            {renderLabel ? renderLabel(opt) : opt}
          </button>
        );
      })}
    </div>
  );
}

// ── 피드 카드 셸 ──────────────────────────────────────────────────────────────────
// 내부 콘텐츠는 각 패널이 children으로 채운다.
export function FeedCard({
  onClick,
  children,
  active = false,
}: {
  onClick: () => void;
  children: ReactNode;
  active?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active || undefined}
      className="map-glass-card map-glass-lift group relative block w-full overflow-hidden rounded-xl border text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-map-accent"
    >
      {children}
    </button>
  );
}

// ── 히어로 위 칩 ──────────────────────────────────────────────────────────────────
export function HeroChip({
  children,
  tone = "light",
}: {
  children: ReactNode;
  tone?: "light" | "dark" | "blue";
}) {
  const cls =
    tone === "dark"
      ? "bg-map-ink text-white"
      : tone === "blue"
        ? "bg-map-selected text-map-accent"
        : "bg-white text-map-ink";
  return <span className={`text-[11px] font-semibold px-2 py-1 rounded-md ${cls}`}>{children}</span>;
}

// ── 태그 pill ────────────────────────────────────────────────────────────────────
export function TagPill({ children }: { children: ReactNode }) {
  return (
    <span className="text-[11px] font-medium px-2.5 py-1 bg-map-raised text-map-muted rounded-md">
      {children}
    </span>
  );
}
