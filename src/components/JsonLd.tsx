import { getAllJsonLd } from "@/lib/jsonLd";

export function JsonLd() {
  const graphs = getAllJsonLd();
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": graphs,
        }),
      }}
    />
  );
}
