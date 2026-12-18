import { SITE_NAME, SITE_TAGLINE, absoluteUrl, jsonLd } from "@/lib/seo";
import MapHome from "./MapHome";

export default function Home() {
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: absoluteUrl("/"),
    inLanguage: "ko",
    description: SITE_TAGLINE,
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(website) }} />
      <MapHome />
    </>
  );
}
