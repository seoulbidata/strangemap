"use client";

import Image from "next/image";
import { useState } from "react";
import { useLocale } from "@/i18n/LocaleContext";

interface Props {
  size?: "md" | "sm";
}

export default function LanguageToggle({ size = "md" }: Props) {
  const { locale, setLocale, t } = useLocale();
  const [imgError, setImgError] = useState(false);
  const next = locale === "ko" ? "en" : "ko";

  return (
    <button
      onClick={() => setLocale(next)}
      title={t("lang.toggleTo")}
      aria-label={t("lang.toggleTo")}
      className={`pointer-events-auto grid shrink-0 place-items-center map-glass-control rounded-lg border border-map-line text-xs font-bold text-map-secondary shadow-sm transition-colors hover:bg-map-raised focus-visible:outline-2 focus-visible:outline-map-accent ${size === "sm" ? "h-12 w-10" : "size-10"}`}
    >
      {imgError ? (next === "en" ? "EN" : "한") : (
        <Image
          src="/icons/translation.png"
          alt=""
          width={size === "sm" ? 24 : 28}
          height={size === "sm" ? 24 : 28}
          className="object-contain"
          onError={() => setImgError(true)}
        />
      )}
    </button>
  );
}
