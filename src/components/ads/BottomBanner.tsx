"use client";

import { AD_CLIENT, BOTTOM_BANNER_SLOT, useAdSensePush } from "./adsense";
import AdSenseScript from "./AdSenseScript";

/** 여행 문서 본문이 끝난 후에만 표시하는 수평형 배너. */
export default function BottomBanner() {
  const { insRef, ready } = useAdSensePush();

  return (
    <div className="ad-placement mx-auto w-full max-w-3xl px-4 sm:px-6">
      {ready && <AdSenseScript />}
      <span className="ad-placement-label mb-2 text-right text-[11px] font-medium text-map-muted">광고</span>
      <ins
        ref={insRef}
        className={ready ? "adsbygoogle" : undefined}
        style={{ display: "block", minHeight: 1 }}
        data-ad-client={AD_CLIENT}
        data-ad-slot={BOTTOM_BANNER_SLOT}
        data-ad-format="horizontal"
        data-full-width-responsive="false"
      />
    </div>
  );
}
