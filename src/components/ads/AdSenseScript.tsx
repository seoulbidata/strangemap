"use client";

import Script from "next/script";
import { AD_CLIENT } from "./adsense";

/** 실제로 화면에 나타날 광고 단위에서만 호출한다. Next.js가 로더를 한 번만 삽입한다. */
export default function AdSenseScript() {
  return (
    <Script
      id="adsbygoogle-loader"
      strategy="afterInteractive"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${AD_CLIENT}`}
      crossOrigin="anonymous"
    />
  );
}
