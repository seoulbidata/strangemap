"use client";

import { useState } from "react";
import { THEME_COURSES, placeStopCount, type ThemeCourse } from "@/data/themeCourses";
import { courseImageSrc } from "@/lib/courseImage";
import { isAIDraft } from "@/lib/aiCourseDraft";
import { useLocale, type Locale } from "@/i18n/LocaleContext";
import { categoryLabel, chipLabel } from "@/i18n/enums";
import { getCourseText } from "@/i18n/courseText";
import { FeedCard, FeedHeader, FeedShell, FilterPills, TagPill } from "./_feedKit";

interface Props {
  /** 카드 클릭 시 우측 코스 디테일 패널을 연다 */
  onOpenCourse: (course: ThemeCourse) => void;
  activeCourseId: string | null;
  /** "나만의 코스 만들기" CTA → 나만의 코스 탭으로 이동 (없으면 CTA 미노출 — 모바일) */
  onCreateMyCourse?: () => void;
}

const CATEGORIES = ["전체", "역사", "야경/자연", "서울배경 컨텐츠", "Hot플레이스", "문화", "로컬", "운동"] as const;
type CatFilter = (typeof CATEGORIES)[number];

export default function CourseCollection({ onOpenCourse, activeCourseId, onCreateMyCourse }: Props) {
  const { t, locale } = useLocale();
  const [activeCategory, setActiveCategory] = useState<CatFilter>("전체");

  const list =
    activeCategory === "전체" ? THEME_COURSES : THEME_COURSES.filter((c) => c.category === activeCategory);

  return (
    <FeedShell>
      <FeedHeader title={t("course.title")} subtitle={t("course.subtitle")} />
      <div className="px-5 pb-3 pt-4 md:pt-0">
        <FilterPills options={CATEGORIES} value={activeCategory} onChange={setActiveCategory} renderLabel={(cat) => categoryLabel(cat, locale)} />
      </div>

      {/* 피드 */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pt-1 pb-4">
        {list.length === 0 ? (
          <p className="text-sm text-map-muted text-center mt-12 leading-relaxed">
            {t("course.emptyCategory")}
          </p>
        ) : (
          <div className="space-y-3">
            {list.map((course) => (
              <CourseFeedCard
                key={course.id}
                course={getCourseText(course, locale)}
                isActive={activeCourseId === course.id}
                onOpen={() => onOpenCourse(course)}
              />
            ))}
          </div>
        )}
      </div>

      {/* 나만의 코스 만들기 → 나만의 코스 탭 (칩 위저드) */}
      {onCreateMyCourse && (
        <div className="border-t border-map-line bg-white/40 px-5 py-4">
          <button
            onClick={onCreateMyCourse}
            className="w-full min-h-11 rounded-lg bg-map-ink text-white text-sm font-semibold hover:bg-map-secondary transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-map-accent"
          >
            {t("course.create")}
          </button>
        </div>
      )}
    </FeedShell>
  );
}

function CourseFeedCard({
  course,
  isActive,
  onOpen,
}: {
  course: ThemeCourse;
  isActive: boolean;
  onOpen: () => void;
}) {
  const { t, locale } = useLocale();
  const isAI = isAIDraft(course);
  const photo = isAI ? null : courseImageSrc(course);

  return (
    <FeedCard onClick={onOpen} active={isActive}>
      {photo && (
        <div
          className="aspect-[2/1] bg-map-raised bg-center bg-cover"
          style={{ backgroundImage: `url('${photo}')` }}
        />
      )}
      <div className="p-4">
        <div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-2 text-xs font-medium text-map-muted">
          <span>{isAI && course.purposes?.length
            ? course.purposes.slice(0, 3).map((purpose) => chipLabel(purpose, locale)).join(" · ")
            : categoryLabel(course.category, locale)}
          </span>
          {isActive && <span className="text-map-accent">{t("course.badge.active")}</span>}
        </div>
        <h3 className="text-base font-bold leading-snug text-map-ink [word-break:keep-all]">{course.title}</h3>
        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-map-secondary [word-break:keep-all]">{course.subtitle}</p>

        <dl className="mt-3 grid grid-cols-3 gap-2 border-t border-map-line pt-3">
          <MiniStat value={shortDistance(course.distance)} label={t("course.stat.distance")} />
          <MiniStat value={shortDuration(course.totalDuration, locale)} label={t("course.stat.duration")} />
          <MiniStat value={t("course.stopsUnit", { n: placeStopCount(course) })} label={t("course.stat.stops")} />
        </dl>

        <div className="mt-3 flex flex-wrap gap-1">
          {course.tags.slice(0, 3).map((tag) => <TagPill key={tag}>{tag}</TagPill>)}
        </div>
      </div>
    </FeedCard>
  );
}

// 긴 원문(예: "8.1km (도보 + 대중교통 병행 권장)")에서 핵심 수치만 뽑아 작은 카드에 맞춘다.
function shortDistance(s: string): string {
  const km = s.match(/(\d+(?:\.\d+)?)\s*km/);
  if (km) return `${km[1]}km`;
  return s.split(/[\s(]/)[0] || s;
}

function shortDuration(s: string, locale: Locale): string {
  const hourUnit = locale === "en" ? "h" : "시간";
  const dayUnit = locale === "en" ? "d" : "일";
  // ko/en 표기 모두 파싱 (en 코스 텍스트는 "About 4 hours" 형태)
  const d = s.match(/(\d+)\s*(?:일|day)/i);
  if (d) return `${d[1]}${dayUnit}`;
  const h = s.match(/(\d+(?:\.\d+)?)\s*(?:시간|hour|hr|h\b)/i);
  const m = s.match(/(\d+)\s*(?:분|min)/i);
  if (h) {
    const hours = parseFloat(h[1]) + (m ? parseInt(m[1], 10) / 60 : 0);
    const val = Number.isInteger(hours) ? `${hours}` : hours.toFixed(1);
    return `${val}${hourUnit}`;
  }
  if (m) return locale === "en" ? `${m[1]}min` : `${m[1]}분`;
  return s.replace(/^(약|About|Approx\.?)\s*/i, "");
}

function MiniStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-xs text-map-muted">{label}</dt>
      <dd className="truncate text-sm font-semibold tabular-nums text-map-ink">{value}</dd>
    </div>
  );
}
