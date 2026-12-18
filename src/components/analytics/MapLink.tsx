"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { trackEvent } from "@/lib/analytics";

export default function MapLink({ children, className }: { children: React.ReactNode; className: string }) {
  const pathname = usePathname();
  const section = pathname.split("/")[1];
  return (
    <Link href="/" className={className} onClick={() => trackEvent("content_map_click", { section })}>
      {children}
    </Link>
  );
}
