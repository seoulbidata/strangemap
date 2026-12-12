import type { CourseCategory, ThemeCourse } from "@/data/themeCourses";
import { isAIDraft } from "@/lib/aiCourseDraft";

/**
 * 테마(카테고리)별 기본 히어로 이미지 경로.
 * public/courses/ 아래에 아래 파일명으로 이미지를 넣으면 자동 반영된다.
 */
export const CATEGORY_IMAGE: Record<CourseCategory, string> = {
  "역사": "/courses/history.jpg",
  "야경/자연": "/courses/nightview.jpg",
  "서울배경 컨텐츠": "/courses/drama.jpg",
  "Hot플레이스": "/courses/hotplace.jpg",
  "문화": "/courses/culture.jpg",
  "로컬": "/courses/local.jpg",
  "운동": "/courses/workout.jpg",
};

/**
 * 코스의 히어로 이미지 경로를 결정한다.
 * 우선순위:
 *   1. AI 생성 코스 → null (전용 이미지가 있을 리 없으므로 아예 요청하지 않는다 = 404 방지)
 *   2. course.image (개별 지정 — 외부 URL 포함)
 *   3. /courses/heroes/<course.id>.jpg (id 이름 기반 자동 매핑)
 *   4. null → 사진 없이 콘텐츠 표시
 *
 * public/courses/heroes/ 폴더에 코스 id와 동일한 파일명으로 이미지를 넣으면
 * course.image 없이도 자동으로 적용된다.
 */
export function courseImageSrc(course: Pick<ThemeCourse, "id" | "image" | "category">): string | null {
  if (course.image) return course.image;
  if (isAIDraft(course)) return null;
  return `/courses/heroes/${course.id}.jpg`;
}

/**
 * 카테고리 기본 이미지 경로만 반환한다 (heroes 이미지가 없을 때의 폴백용).
 */
export function categoryImageSrc(category: CourseCategory): string | null {
  return CATEGORY_IMAGE[category] ?? null;
}
