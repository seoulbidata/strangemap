"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import type { POIItem } from "@/app/api/poi/route";
import type { ThemeCourse } from "@/data/themeCourses";
import SearchPanel from "./SearchPanel";
import CulturePanel from "./CulturePanel";
import SeoulSpotPanel from "./SeoulSpotPanel";
import CourseCollection from "./CourseCollection";
import MyCoursePanel from "./MyCoursePanel";
import NowRecommendPanel, { type NowRecommendPanelProps } from "./NowRecommendPanel";
import SearchRoadPanel, { type RouteDrawPayload, type RouteSearchCache } from "./SearchRoadPanel";
import { useLocale } from "@/i18n/LocaleContext";
import type { UIKey } from "@/i18n/ui.ko";

interface Props {
  pois: POIItem[];
  onSelectPOI: (poi: POIItem) => void;
  congestionPanel: NowRecommendPanelProps;
  onOpenCourse: (course: ThemeCourse) => void;
  /** 나만의 코스 생성 완료 → 저장 + 지도 렌더 + 상세 패널 */
  onCourseReady?: (course: ThemeCourse) => void;
  /** 내가 만든 코스 목록 (나만의 코스 탭 홈 화면) */
  myCourses?: ThemeCourse[];
  /** 내가 만든 코스 삭제 */
  onDeleteMyCourse?: (id: string) => void;
  activeCourseId: string | null;
  onRouteFound?: (payload: RouteDrawPayload) => void;
  onRouteClear?: () => void;
  presetDest?: { label: string; lat: number; lng: number } | null;
  presetOrigin?: { label: string; lat: number; lng: number } | null;
  onClearOrigin?: () => void;
  onClearDest?: () => void;
  routeCacheRef?: React.MutableRefObject<RouteSearchCache>;
  activeTab: TabId | null;
  onActiveTabChange: (tab: TabId | null) => void;
}

type TabId = "search" | "culture" | "spot" | "course" | "myCourse" | "now" | "route";

const TABS: { id: TabId; labelKey: UIKey; icon: string }[] = [
  { id: "search", labelKey: "sidebar.tab.search", icon: "/sidebaricons/search.png" },
  { id: "route", labelKey: "sidebar.tab.route", icon: "/sidebaricons/route.png" },
  { id: "course", labelKey: "sidebar.tab.course", icon: "/sidebaricons/course.png" },
  { id: "myCourse", labelKey: "sidebar.tab.myCourse", icon: "/sidebaricons/ai.png" },
  { id: "spot", labelKey: "sidebar.tab.spot", icon: "/sidebaricons/night.png" },
  { id: "culture", labelKey: "sidebar.tab.culture", icon: "/sidebaricons/culture.png" },
  { id: "now", labelKey: "sidebar.tab.now", icon: "/sidebaricons/now.png" },
];

export default function Sidebar({
  pois,
  onSelectPOI,
  congestionPanel,
  onOpenCourse,
  onCourseReady,
  myCourses,
  onDeleteMyCourse,
  activeCourseId,
  onRouteFound,
  onRouteClear,
  presetDest,
  presetOrigin,
  onClearOrigin,
  onClearDest,
  routeCacheRef,
  activeTab,
  onActiveTabChange,
}: Props) {
  const { t } = useLocale();
  const toggle = (id: TabId) => onActiveTabChange(activeTab === id ? null : id);

  const prevPresetDest = useRef(presetDest);
  const prevPresetOrigin = useRef(presetOrigin);

  useEffect(() => {
    const destChanged = presetDest && presetDest !== prevPresetDest.current;
    const originChanged = presetOrigin && presetOrigin !== prevPresetOrigin.current;

    if (destChanged || originChanged) {
      onActiveTabChange("route");
    }

    prevPresetDest.current = presetDest;
    prevPresetOrigin.current = presetOrigin;
  }, [onActiveTabChange, presetDest, presetOrigin]);

  return (
    <div className="fixed left-0 top-0 bottom-0 z-20 flex pointer-events-none overflow-x-hidden">
      {/* 아이콘 스트립 */}
      <div className="map-glass-panel w-[72px] border-r border-map-line flex flex-col pointer-events-auto">
        {/* 로고 */}
        <div className="h-16 flex items-center justify-center border-b border-map-line shrink-0">
          <Image src="/icons/logo.png" alt="서울로" width={48} height={48} className="rounded-lg" priority />
        </div>

        {/* 탭 버튼 */}
        <div className="flex-1 flex flex-col items-center py-3 gap-1">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            const label = t(tab.labelKey);
            return (
              <button
                key={tab.id}
                onClick={() => toggle(tab.id)}
                title={label}
                aria-pressed={isActive}
                className={`w-16 h-14 rounded-lg flex flex-col items-center justify-center gap-1 transition-colors focus-visible:outline-2 focus-visible:outline-map-accent ${
                  isActive
                    ? "bg-map-selected text-map-accent"
                    : "text-map-secondary hover:bg-map-raised"
                }`}
              >
                <Image src={tab.icon} alt="" width={28} height={28} className="shrink-0 object-contain" />
                <span className="text-[11px] font-medium leading-tight line-clamp-2 w-full text-center px-0.5">
                  {label}
                </span>
              </button>
            );
          })}
        </div>

      </div>

      {/* 패널 — 나만의 코스를 제외한 탭은 활성 시에만 마운트 */}
      {activeTab && activeTab !== "myCourse" && (
        <div className="map-glass-panel w-80 border-r border-map-line flex flex-col pointer-events-auto animate-slide-in overflow-hidden">
          {activeTab === "search" && (
            <SearchPanel pois={pois} onSelectPOI={onSelectPOI} />
          )}
          {activeTab === "culture" && (
            <CulturePanel pois={pois} onSelectPOI={onSelectPOI} />
          )}
          {activeTab === "spot" && (
            <SeoulSpotPanel pois={pois} onSelectPOI={onSelectPOI} />
          )}
          {activeTab === "course" && (
            <CourseCollection
              onOpenCourse={onOpenCourse}
              activeCourseId={activeCourseId}
              onCreateMyCourse={() => onActiveTabChange("myCourse")}
            />
          )}
          {activeTab === "now" && (
            <NowRecommendPanel {...congestionPanel} />
          )}
          {activeTab === "route" && routeCacheRef && (
            <SearchRoadPanel
              onRouteFound={onRouteFound}
              onRouteClear={onRouteClear}
              presetDest={presetDest}
              presetOrigin={presetOrigin}
              onClearOrigin={onClearOrigin}
              onClearDest={onClearDest}
              routeCacheRef={routeCacheRef}
            />
          )}
        </div>
      )}

      {/* 나만의 코스 — 코스 생성(SSE)이 탭을 옮겨도 끊기지 않도록 항상 마운트하고
          비활성 탭일 때는 CSS(display:none)로만 숨긴다. display:none 은 언마운트가 아니라
          리더 루프·진행 상태(phase/doneIdx)가 그대로 살아있어 백그라운드로 생성이 이어진다. */}
      <div
        className={`map-glass-panel w-80 border-r border-map-line flex-col pointer-events-auto overflow-hidden ${
          activeTab === "myCourse" ? "flex animate-slide-in" : "hidden"
        }`}
      >
        <MyCoursePanel
          onCourseReady={onCourseReady}
          myCourses={myCourses}
          onOpenCourse={onOpenCourse}
          onDeleteCourse={onDeleteMyCourse}
          activeCourseId={activeCourseId}
        />
      </div>
    </div>
  );
}
