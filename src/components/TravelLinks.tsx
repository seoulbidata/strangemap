import Link from "next/link";
import { useLocale } from "@/i18n/LocaleContext";

export default function TravelLinks({ compact = false }: { compact?: boolean }) {
  const { locale } = useLocale();
  const ko = locale === "ko";
  return (
    <nav aria-label={ko ? "서울 여행 안내" : "Seoul guides in Korean"}
      className={compact ? "flex shrink-0 items-center gap-3 whitespace-nowrap text-xs font-semibold" : "mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold underline underline-offset-4"}>
      <Link prefetch={false} href="/congestion">{ko ? "혼잡도 보는 법" : "Crowd guide"}</Link>
      <Link prefetch={false} href="/spots">{ko ? "서울 명소" : "Attractions"}</Link>
      <Link prefetch={false} href="/courses">{ko ? "여행 코스" : "Itineraries"}</Link>
    </nav>
  );
}
