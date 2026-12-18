"use client";

import { useState } from "react";
import Image from "next/image";
import type { MobileTabId } from "@/components/mobile/MobileNavigation";
import { CULTURE_CATEGORIES, type CultureCategory } from "@/lib/cultureCategories";
import LanguageToggle from "@/components/LanguageToggle";
import TravelLinks from "@/components/TravelLinks";
import { useLocale } from "@/i18n/LocaleContext";
import { categoryLabel } from "@/i18n/enums";

interface Props {
  showSpots: boolean;
  activeCultureCategory: CultureCategory | null;
  locationStatus: "idle" | "requesting" | "granted" | "denied" | "unavailable" | "error";
  onOpenTab: (tab: MobileTabId) => void;
  onToggleSpots: () => void;
  onSelectCultureCategory: (cat: CultureCategory | null) => void;
  onRequestLocation: () => void;
}

export default function MobileMapControls({
  showSpots,
  activeCultureCategory,
  locationStatus,
  onOpenTab,
  onToggleSpots,
  onSelectCultureCategory,
  onRequestLocation,
}: Props) {
  const { t, locale } = useLocale();
  const [isCultureOpen, setIsCultureOpen] = useState(false);
  const isLocationGranted = locationStatus === "granted";
  const isLocationRequesting = locationStatus === "requesting";

  // Handle main culture pill click
  const handleMainCultureClick = () => {
    const nextIsCultureOpen = !isCultureOpen;
    setIsCultureOpen(nextIsCultureOpen);
    
    // If we are closing the accordion, clear the active category (so markers disappear)
    if (!nextIsCultureOpen) {
      onSelectCultureCategory(null);
    }
  };

  // Handle category chip click
  const handleCategoryClick = (cat: CultureCategory) => {
    onSelectCultureCategory(activeCultureCategory === cat ? null : cat);
  };

  return (
    <>
      {/* 1. 상단 컨트롤 패널 (검색 바 + 필터) */}
      <div className="pointer-events-none fixed inset-x-0 top-3 z-30 px-4 md:hidden flex flex-col gap-2">
        
        {/* 검색창 및 길찾기 버튼 그룹 */}
        <div className="flex gap-2 w-full items-center">
          {/* 검색창 */}
          <button
            onClick={() => onOpenTab("search")}
            className="pointer-events-auto flex-1 min-w-0 h-12 rounded-xl map-glass-control border border-map-line shadow-sm px-3 flex items-center gap-2 text-map-secondary transition-colors hover:bg-map-raised"
          >
            <Image src="/icons/logo.png" alt="Seoulro" width={28} height={28} className="rounded-md shrink-0" priority />
            <span className="min-w-0 flex-1 truncate text-left text-sm font-medium">
              {t("mobile.searchBar")}
            </span>
            <svg aria-hidden="true" className="w-5 h-5 text-[#FE9C00] shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>

          {/* 길찾기 버튼 */}
          <button
            onClick={() => onOpenTab("route")}
            className="pointer-events-auto size-12 shrink-0 rounded-xl map-glass-control border border-map-line shadow-sm grid place-items-center text-map-secondary transition-colors hover:bg-map-raised"
            title={t("sidebar.tab.route")}
            aria-label={t("mobile.routeOpen")}
          >
            <Image src="/sidebaricons/route.png" alt="" width={24} height={24} className="object-contain" />
          </button>

          {/* 언어 전환 (모바일 컴팩트) */}
          <LanguageToggle size="sm" />
        </div>

        {/* 지도 레이어 필터 */}
        <div className="pointer-events-auto flex flex-col gap-2">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {/* 문화행사 필터 */}
            <button
              onClick={handleMainCultureClick}
              aria-expanded={isCultureOpen}
              className={`shrink-0 h-9 rounded-lg px-3 text-[13px] font-semibold border shadow-sm transition-colors flex items-center gap-2 ${isCultureOpen
                ? "bg-map-selected border-map-line text-map-accent"
                : "map-glass-control border-map-line text-map-secondary"
              }`}
            >
              <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-[#7C3AED]" />
              {activeCultureCategory
                ? t("mobile.culturePrefix", { cat: categoryLabel(activeCultureCategory, locale) })
                : t("sidebar.tab.culture")}
              <span aria-hidden="true" className={`text-[8px] motion-safe:transition-transform ${isCultureOpen ? "rotate-180" : ""}`}>▼</span>
            </button>

            {/* 서울명소 필터 */}
            <button
              onClick={onToggleSpots}
              aria-pressed={showSpots}
              className={`shrink-0 h-9 rounded-lg px-3 text-[13px] font-semibold border shadow-sm transition-colors flex items-center gap-2 ${
                showSpots
                  ? "bg-map-selected border-map-line text-map-accent"
                  : "map-glass-control border-map-line text-map-secondary"
              }`}
            >
              <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-[#FE9C00]" />
              {t("sidebar.tab.spot")}
            </button>
            <div className="map-glass-control flex h-9 shrink-0 items-center rounded-lg border border-map-line px-3 text-map-secondary shadow-sm">
              <TravelLinks compact />
            </div>
          </div>

          {/* 아코디언 형태로 열리는 문화행사 카테고리 선택기 */}
          {isCultureOpen && (
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar animate-fade-down">
              {CULTURE_CATEGORIES.map((cat) => {
                const isActive = activeCultureCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => handleCategoryClick(cat)}
                    aria-pressed={isActive}
                    className={`shrink-0 h-9 rounded-lg px-3 text-xs font-semibold border border-map-line transition-colors ${isActive
                      ? "bg-map-selected text-map-accent"
                      : "map-glass-control text-map-secondary hover:bg-map-raised/70"
                    }`}
                  >
                    {categoryLabel(cat, locale)}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* 2. 우측 플로팅 컨트롤러 (내 위치만 남김) */}
      <div className="pointer-events-none fixed right-4 bottom-24 z-10 flex flex-col gap-2.5 md:hidden">
        {/* 내 위치 버튼 */}
        <button
          onClick={onRequestLocation}
          disabled={isLocationRequesting}
          aria-busy={isLocationRequesting}
          className={`pointer-events-auto size-12 rounded-xl border border-map-line shadow-sm grid place-items-center transition-colors disabled:opacity-60 ${isLocationGranted
            ? "bg-map-selected text-map-accent"
            : "map-glass-control text-map-secondary hover:bg-map-raised/70"
          }`}
          title={t("mobile.myLocation")}
          aria-label={t("mobile.myLocation")}
        >
          <Image src="/sidebaricons/mylocation.png" alt="" width={24} height={24} className="object-contain" />
        </button>
      </div>
    </>
  );
}
