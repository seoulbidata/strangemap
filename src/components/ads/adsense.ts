"use client";

import { useEffect, useRef, useState } from "react";

/** 애드센스 게시자 ID. 로더 스크립트는 layout.tsx의 <head>에서 불러온다. */
export const AD_CLIENT = "ca-pub-7327215771002130";

/**
 * 인피드(네이티브) 광고 단위.
 * AdSense 콘솔 > 광고 > 광고 단위 기준 > 인피드 광고에서 만든 뒤 두 값을 채운다.
 * 비워두면 AdFeedCard가 아무것도 렌더링하지 않으므로 안전하게 배포할 수 있다.
 */
export const IN_FEED_SLOT = "4900463689";
export const IN_FEED_LAYOUT_KEY = "-6w+ec+1u-6a+8b";

/** fluid(인피드) 광고가 요구하는 최소 실폭. 이보다 좁으면 애드센스가 요청을 거부한다. */
const MIN_FLUID_WIDTH = 250;

/**
 * <ins>가 "실제로 폭을 가진 뒤에" 애드센스에 광고 요청을 넣는다. ins에 붙일 ref와,
 * className="adsbygoogle"을 붙여도 되는지(ready)를 돌려준다.
 *
 * 폭을 재는 이유 — 사이드바(데스크톱)와 바텀시트(모바일)는 서로를 display:none으로 가릴 뿐
 * 둘 다 React 트리에 마운트된다. 숨은 쪽은 폭이 0이라 광고를 받을 수 없다.
 * 바텀시트가 열리며 폭이 생기는 경우도 있어서 ResizeObserver로 기다린다.
 *
 * 클래스를 늦게 붙이는 이유 — push({})는 "이 ins"가 아니라 문서에서 아직 안 채워진
 * 첫 번째 ins.adsbygoogle을 채운다. 숨은 사본에도 클래스가 있으면 보이는 쪽의 push가
 * DOM 앞쪽의 숨은 사본으로 가서 "Fluid responsive ads must be at least 250px wide:
 * availableWidth=0" 에러가 난다. 그래서 폭이 확인된 ins에만 클래스를 붙이고 그 뒤에 push한다.
 *
 * push는 <ins> 하나당 정확히 한 번만 — 두 번 넣으면 애드센스가 에러를 낸다.
 */
export function useAdSensePush() {
  const insRef = useRef<HTMLModElement>(null);
  const [ready, setReady] = useState(false);
  const pushed = useRef(false);

  // 1단계: 폭이 생길 때까지 기다린다.
  useEffect(() => {
    const el = insRef.current;
    if (!el) return;

    const observer = new ResizeObserver(() => check());

    function check() {
      if (!el || el.getBoundingClientRect().width < MIN_FLUID_WIDTH) return;
      observer.disconnect();
      setReady(true);
    }

    observer.observe(el);
    check();

    return () => observer.disconnect();
  }, []);

  // 2단계: 클래스가 붙은 뒤 한 번만 push.
  useEffect(() => {
    if (!ready || pushed.current) return;
    pushed.current = true;
    try {
      const w = window as typeof window & { adsbygoogle?: unknown[] };
      (w.adsbygoogle = w.adsbygoogle || []).push({});
    } catch {
      // 애드블록 등으로 로더가 없으면 조용히 넘어간다.
    }
  }, [ready]);

  return { insRef, ready };
}
