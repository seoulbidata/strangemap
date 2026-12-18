"use client";

import { useEffect, useRef, useState } from "react";

export const AD_CLIENT = "ca-pub-7327215771002130";
export const IN_FEED_SLOT = "4900463689";
export const IN_FEED_LAYOUT_KEY = "-6w+ec+1u-6a+8b";
export const BOTTOM_BANNER_SLOT = "4148795157";

const MIN_AD_WIDTH = 250;

/**
 * 광고가 운영 도메인에서 충분한 폭을 가지고 화면에 나타났을 때만 초기화한다.
 * 데스크톱/모바일 피드의 숨겨진 사본이나 화면 밖의 광고를 미리 요청하지 않는다.
 */
export function useAdSensePush() {
  const insRef = useRef<HTMLModElement>(null);
  const [ready, setReady] = useState(false);
  const pushed = useRef(false);

  useEffect(() => {
    if (!["seoulro.site", "www.seoulro.site"].includes(window.location.hostname)) return;

    const element = insRef.current;
    if (!element) return;
    let visible = false;

    function check() {
      if (!element || !visible || element.getBoundingClientRect().width < MIN_AD_WIDTH) return;
      resize.disconnect();
      intersection.disconnect();
      setReady(true);
    }

    const resize = new ResizeObserver(check);
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      check();
    });

    resize.observe(element);
    intersection.observe(element);

    return () => {
      resize.disconnect();
      intersection.disconnect();
    };
  }, []);

  // adsbygoogle 클래스가 붙은 뒤 같은 ins에 광고를 두 번 요청하지 않는다.
  useEffect(() => {
    if (!ready || pushed.current) return;
    pushed.current = true;
    try {
      const browser = window as typeof window & { adsbygoogle?: unknown[] };
      (browser.adsbygoogle = browser.adsbygoogle ?? []).push({});
    } catch {
      // 광고 차단 또는 네트워크 오류가 콘텐츠 이용을 방해하지 않도록 한다.
    }
  }, [ready]);

  return { insRef, ready };
}
