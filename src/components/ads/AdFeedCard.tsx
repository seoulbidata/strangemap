"use client";

import { useLocale } from "@/i18n/LocaleContext";
import { AD_CLIENT, IN_FEED_SLOT, IN_FEED_LAYOUT_KEY, useAdSensePush } from "./adsense";
import AdSenseScript from "./AdSenseScript";

/** 피드 콘텐츠 사이에 배치하는 기존 인피드 광고 단위. */
export default function AdFeedCard() {
  const { t } = useLocale();
  const { insRef, ready } = useAdSensePush();

  return (
    <div className="ad-placement overflow-hidden rounded-[22px] bg-white has-[ins[data-ad-status=filled]]:shadow-[0_6px_24px_rgba(20,30,50,0.07)]">
      {ready && <AdSenseScript />}
      <span className="ad-placement-label px-3 pt-2 text-right text-[11px] text-map-muted">
        {t("common.ad")}
      </span>
      <ins
        ref={insRef}
        className={ready ? "adsbygoogle" : undefined}
        style={{ display: "block", minHeight: 1 }}
        data-ad-client={AD_CLIENT}
        data-ad-slot={IN_FEED_SLOT}
        data-ad-format="fluid"
        data-ad-layout-key={IN_FEED_LAYOUT_KEY}
      />
    </div>
  );
}

/** 목록에 콘텐츠가 충분한 경우 처음 두 광고 위치만 사용한다. */
export const AD_EVERY = 6;
export const MAX_FEED_ADS = 2;
export const inFeedAdReady = Boolean(IN_FEED_SLOT && IN_FEED_LAYOUT_KEY);
