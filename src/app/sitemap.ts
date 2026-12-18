import type { MetadataRoute } from "next";
import { getCourses } from "@/lib/content/courses";
import { getSpots } from "@/lib/content/spots";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  // 콘텐츠별 수정일을 기록하기 전까지 배포 시각을 lastmod로 보내지 않는다.
  return [
    ...["/", "/courses", "/spots", "/congestion"].map(path => ({ url: absoluteUrl(path) })),
    ...getCourses().map(({ slug, hero }) => ({
      url: absoluteUrl(`/courses/${slug}`),
      images: hero === "/og/default.jpg" ? undefined : [absoluteUrl(hero)],
    })),
    ...getSpots().map(({ slug, image }) => ({
      url: absoluteUrl(`/spots/${slug}`),
      images: [absoluteUrl(image)],
    })),
  ];
}
