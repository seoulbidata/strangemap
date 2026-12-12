"use client";

import Image from "next/image";
import { useLocale } from "@/i18n/LocaleContext";
import type { UIKey } from "@/i18n/ui.ko";

// "myCourse" 는 데스크톱 사이드바 전용 탭 — 공유 상태 타입 호환을 위해 포함만 하고,
// 모바일 네비/바텀시트 노출은 추후 (모바일 대응 시) 붙인다.
export type MobileTabId = "culture" | "spot" | "course" | "myCourse" | "now" | "search" | "route";

const TABS: { id: MobileTabId; labelKey: UIKey; icon: string }[] = [
  { id: "culture", labelKey: "sidebar.tab.culture", icon: "/sidebaricons/culture.png" },
  { id: "spot", labelKey: "sidebar.tab.spot", icon: "/sidebaricons/night.png" },
  { id: "course", labelKey: "sidebar.tab.courseShort", icon: "/sidebaricons/course.png" },
  { id: "now", labelKey: "sidebar.tab.now", icon: "/sidebaricons/now.png" },
];

interface Props {
  activeTab: MobileTabId | null;
  onTabChange: (tab: MobileTabId | null) => void;
}

export default function MobileNavigation({ activeTab, onTabChange }: Props) {
  const { t } = useLocale();
  const toggle = (id: MobileTabId) => {
    onTabChange(activeTab === id ? null : id);
  };

  return (
    <nav className="map-glass-panel fixed left-0 right-0 bottom-0 z-40 border-t border-map-line md:hidden">
      <div className="flex items-center gap-1 px-2 pt-2 pb-[calc(env(safe-area-inset-bottom)+8px)]">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          const label = t(tab.labelKey);
          return (
            <button
              key={tab.id}
              onClick={() => toggle(tab.id)}
              className={`h-12 min-w-0 flex-1 rounded-lg flex flex-col items-center justify-center gap-1 transition-colors focus-visible:outline-2 focus-visible:outline-map-accent ${
                isActive
                  ? "bg-map-selected text-map-accent"
                  : "text-map-secondary hover:bg-map-raised"
              }`}
              title={label}
              aria-pressed={isActive}
            >
              <Image src={tab.icon} alt="" width={22} height={22} className="shrink-0 object-contain" />
              <span className="text-[11px] font-semibold leading-none">
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
