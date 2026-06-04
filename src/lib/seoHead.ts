import { SITE } from "./site";
import { getPageMeta, PAGE_SEO, SITE_KEYWORDS, DEFAULT_OG_IMAGE } from "./seo";
import { getAllJsonLd } from "./jsonLd";

/** Build HTML injected into index.html at build time (visible to Google without JS). */
export function buildStaticHeadHtml(
  siteUrl: string,
  googleSiteVerification?: string
): string {
  const meta = getPageMeta(PAGE_SEO.home, siteUrl);
  const canonical = siteUrl.replace(/\/$/, "");
  const ogImage = DEFAULT_OG_IMAGE;
  const keywords = SITE_KEYWORDS.join(", ");
  const graphs = getAllJsonLd(siteUrl);
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": graphs,
  }).replace(/</g, "\\u003c");

  const verification = googleSiteVerification
    ? `    <meta name="google-site-verification" content="${googleSiteVerification}" />\n`
    : "";

  return `${verification}    <meta name="description" content="${escapeAttr(meta.description)}" />
    <meta name="keywords" content="${escapeAttr(keywords)}" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <meta name="author" content="${escapeAttr(SITE.name)}" />
    <meta name="geo.region" content="IN-UT" />
    <meta name="geo.placename" content="Badrinath" />
    <link rel="canonical" href="${canonical}" />
    <link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap.xml" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="en_IN" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:site_name" content="${escapeAttr(SITE.name)}" />
    <meta property="og:title" content="${escapeAttr(meta.ogTitle)}" />
    <meta property="og:description" content="${escapeAttr(meta.description)}" />
    <meta property="og:image" content="${escapeAttr(ogImage)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeAttr(meta.ogTitle)}" />
    <meta name="twitter:description" content="${escapeAttr(meta.description)}" />
    <meta name="twitter:image" content="${escapeAttr(ogImage)}" />
    <script type="application/ld+json">${jsonLd}</script>`;
}

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;");
}
