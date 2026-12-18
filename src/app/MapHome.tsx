"use client";

import TravelLinks from "@/components/TravelLinks";
import dynamic from "next/dynamic";
import WelcomeModal from "@/components/WelcomeModal";
import FeedbackButton from "@/components/FeedbackButton";
import { LocaleProvider } from "@/i18n/LocaleContext";

const MapView = dynamic(() => import("@/components/map/MapView"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full flex-col items-center justify-center px-6 text-center text-[#1B3A6B]">
      <h1 className="text-xl font-bold">서울로 | 서울 실시간 혼잡도 지도</h1>
      <p className="mt-3 text-sm">서울시 도시데이터로 주요 지역의 혼잡도를 비교하고 여행 코스를 찾아보세요.</p>
      <TravelLinks />
      <p role="status" className="mt-6 text-sm">지도를 불러오는 중…</p>
    </div>
  ),
});

export default function Home() {
  return (
    // .app-shell — globals.css 가 이 클래스를 보고 body 스크롤을 잠근다(지도 화면 전용)
    <main
      style={{ width: "100%", height: "100vh", overflow: "hidden" }}
      className="app-shell bg-[#F5F2EC]"
    >
      <LocaleProvider>
        <WelcomeModal />
        <MapView />
        <FeedbackButton />
      </LocaleProvider>
    </main>
  );
}
