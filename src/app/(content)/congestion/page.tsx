import BottomBanner from "@/components/ads/BottomBanner";
import MapLink from "@/components/analytics/MapLink";
import type { Metadata } from "next";
import Link from "next/link";
import { SEOUL_PLACES, SELECTABLE_ZONES } from "@/lib/seoulPlaces";
import { CONGESTION_SCALE } from "@/lib/placeCongestion";
import { getSpotBySlug } from "@/lib/content/spots";
import { absoluteUrl, breadcrumbLd, jsonLd } from "@/lib/seo";

const title = "서울 실시간 혼잡도 보는 법과 지역별 나들이 코스";
const description = "서울로 지도에서 관심 구역을 선택하면 혼잡도 등급과 관측 시각을 확인할 수 있습니다. 성수, 광화문, 한강에서 어디를 먼저 갈지 정하는 방법을 소개합니다.";
const path = "/congestion";
const comparisons = [
  { name: "성수 카페거리와 서울숲", tip: "카페거리가 붐비고 서울숲이 여유롭다면 공원부터 걸어보세요. 카페로 이동하기 전에 등급을 다시 확인하면 좋습니다.", slug: "seongsu-vibe", spots: ["seoul-forest", "ttukseom-park"] },
  { name: "경복궁과 광화문·덕수궁", tip: "경복궁 입장 마감이 가깝다면 궁을 먼저 보세요. 시간이 넉넉하면 광화문 일대와 비교해 덜 붐비는 쪽에서 출발하세요.", slug: "palace-trail", spots: ["gyeongbokgung-palace", "gwanghwamun-square", "deoksugung-stonewall-walkway"] },
  { name: "여의도한강공원과 반포한강공원", tip: "야경을 보러 출발하기 전에 두 공원을 비교하세요. 여의도 업무지구와 한강공원은 따로 표시되므로 공원 이름을 확인하세요.", slug: "hangang-night", spots: ["yeouido-hangang-park-water-light-square", "banpo-bridge-moonlight-rainbow-fountain", "jamsu-bridge"] },
];

export const metadata: Metadata = {
  title, description, alternates: { canonical: path },
  openGraph: { title, description, url: absoluteUrl(path), images: ["/og/default.jpg"] },
  twitter: { card: "summary_large_image", title, description, images: ["/og/default.jpg"] },
};

export default function CongestionGuide() {
  const crumbs = breadcrumbLd([{ name: "홈", path: "/" }, { name: title, path }]);
  return (
    <article className="mx-auto max-w-3xl space-y-10 px-5 py-12 leading-7 text-[#44403C] [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-[#1B3A6B]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(crumbs) }} />
      <header>
        <h1 className="text-3xl font-extrabold leading-tight text-[#1B3A6B]">{title}</h1>
        <p className="mt-5">{description}</p>
        <MapLink className="mt-5 inline-block rounded-xl bg-[#1B3A6B] px-5 py-3 font-bold text-white">실시간 혼잡도 지도 열기</MapLink>
      </header>
      <section>
        <h2>지도 색깔은 무엇을 뜻하나요?</h2>
        <ul className="mb-3 flex flex-wrap gap-4">
          {Object.values(CONGESTION_SCALE).map(({ label, heatColor }) => (
            <li key={label} className="flex items-center gap-2 font-bold">
              <span className="size-3 rounded-full" style={{ backgroundColor: heatColor }} />{label}
            </li>
          ))}
        </ul>
        <p>색은 구역 전체의 혼잡도를 나타냅니다. 추정 인구가 범위로 나오면 최솟값과 최댓값을 함께 읽으세요. 특정 매장의 대기 시간이나 남은 좌석 수는 알 수 없습니다.</p>
      </section>
      <section>
        <h2>사람이 많을 때 어디부터 갈까요?</h2>
        {comparisons.map(({ name, tip, slug, spots }) => (
          <div key={slug} className="mt-5 rounded-xl border border-[#FDECC8] bg-white p-5">
            <h3 className="font-bold">{name}</h3>
            <p className="my-2">{tip}</p>
            <ul className="mb-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
              {spots.map(getSpotBySlug).filter((spot) => spot !== undefined).map((spot) => (
                <li key={spot.slug}><Link href={`/spots/${spot.slug}`} className="text-[#994400] underline underline-offset-4">{spot.name} 방문 안내</Link></li>
              ))}
            </ul>
            <Link href={`/courses/${slug}`} className="font-semibold text-[#994400] underline underline-offset-4">{name} 관련 코스 보기</Link>
          </div>
        ))}
      </section>
      <section>
        <h2>어느 지역의 혼잡도를 확인할 수 있나요?</h2>
        <p>서울로의 조회 대상은 {SEOUL_PLACES.length}곳입니다. 값이 비어 있으면 해당 시점의 혼잡도를 알 수 없습니다.</p>
        <dl className="mt-4 divide-y divide-[#FDECC8]">
          {[...SELECTABLE_ZONES, "기타"].map(zone => (
            <div key={zone} className="py-3">
              <dt className="font-bold">{zone}</dt>
              <dd>{SEOUL_PLACES.filter(place => place.zone === zone).map(place => place.displayName).join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section>
        <h2>혼잡도는 언제 측정한 값인가요?</h2>
        <p>구역을 선택한 뒤 ‘기준’ 옆에 표시된 시각을 확인하세요. 서울로는 <a className="underline" href="https://data.seoul.go.kr/dataList/OA-21778/A/1/datasetView.do">서울열린데이터광장</a>의 실시간 인구 데이터를 5분간 캐시합니다. 원자료의 관측 시각과 지도를 연 시각은 다를 수 있습니다.</p>
      </section>
      <BottomBanner />
    </article>
  );
}
