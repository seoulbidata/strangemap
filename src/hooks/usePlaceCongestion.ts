"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { CongestionData } from "@/app/api/places/congestion/route";

export function usePlaceCongestion(enabled: boolean) {
  const [data, setData] = useState<Record<string, CongestionData> | null>(null);
  const [updatedAt, setUpdatedAt] = useState<Date | null>(null);
  const [error, setError] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const request = useRef<AbortController | null>(null);

  const load = useCallback(async (manual = false) => {
    if (request.current) return;
    const controller = new AbortController();
    request.current = controller;
    setError(false);
    setRefreshing(manual);

    try {
      const response = await fetch("/api/places/congestion", { signal: controller.signal });
      if (!response.ok) throw new Error("Failed to load place congestion");
      const result: Record<string, CongestionData> = await response.json();
      if (controller.signal.aborted) return;
      setData(result);
      setUpdatedAt(new Date());
    } catch {
      if (!controller.signal.aborted) setError(true);
    } finally {
      if (!controller.signal.aborted) {
        request.current = null;
        setRefreshing(false);
      }
    }
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const initial = window.setTimeout(load, 0);
    const interval = window.setInterval(load, 5 * 60 * 1000);
    return () => {
      window.clearTimeout(initial);
      window.clearInterval(interval);
      request.current?.abort();
      request.current = null;
    };
  }, [enabled, load]);

  return {
    data,
    updatedAt,
    error,
    refreshing,
    loading: data === null && !error,
    refresh: () => load(true),
  };
}
