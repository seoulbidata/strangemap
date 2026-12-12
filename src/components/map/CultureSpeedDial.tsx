"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { CULTURE_CATEGORIES, type CultureCategory } from "@/lib/cultureCategories";
import { useLocale } from "@/i18n/LocaleContext";
import { categoryLabel } from "@/i18n/enums";

interface Props {
  activeCategory: CultureCategory | null;
  onSelectCategory: (cat: CultureCategory | null) => void;
}

export default function CultureSpeedDial({ activeCategory, onSelectCategory }: Props) {
  const { t, locale } = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  function handleMainClick() {
    setIsOpen((v) => !v);
    if (isOpen && activeCategory) onSelectCategory(null);
  }

  function handleChipClick(cat: CultureCategory) {
    onSelectCategory(activeCategory === cat ? null : cat);
  }

  return (
    <div ref={ref} className="relative">
      <button
        onClick={handleMainClick}
        aria-expanded={isOpen}
        className={`flex min-h-10 items-center gap-2 rounded-lg border border-map-line px-3 text-sm font-semibold shadow-sm whitespace-nowrap transition-colors ${activeCategory || isOpen
          ? "bg-map-selected text-map-accent"
          : "map-glass-control text-map-secondary hover:bg-map-raised/70"
        }`}
      >
        <Image src="/sidebaricons/culture.png" alt="" width={18} height={18} className="shrink-0 object-contain" />
        {activeCategory ? categoryLabel(activeCategory, locale) : t("map.cultureToggle")}
        <span aria-hidden="true" className={`text-[10px] motion-safe:transition-transform ${isOpen ? "rotate-180" : ""}`}>▼</span>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 z-30 mt-2 min-w-full map-glass-control rounded-xl border border-map-line p-1 shadow-sm">
          {CULTURE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => handleChipClick(cat)}
              aria-pressed={activeCategory === cat}
              className={`block min-h-9 w-full whitespace-nowrap rounded-lg px-3 text-left text-sm font-medium transition-colors ${activeCategory === cat
                ? "bg-map-selected text-map-accent"
                : "text-map-secondary hover:bg-map-raised"
              }`}
            >
              {categoryLabel(cat, locale)}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
