import { useLayoutEffect } from "react";
import { DEFAULT_OG_IMAGE, getPageMeta, SITE_URL } from "@/lib/seo";
import { SITE } from "@/lib/site";

type SeoConfig = {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
};

function setMeta(name: string, content: string, property = false) {
  const attr = property ? "property" : "name";
  let el = document.querySelector(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function usePageMeta(seo: SeoConfig) {
  const meta = getPageMeta(seo);

  useLayoutEffect(() => {
    document.title = meta.title;

    let canonical = document.querySelector(
      'link[rel="canonical"]'
    ) as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = meta.canonical;

    setMeta("description", meta.description);
    setMeta("keywords", meta.keywords);
    setMeta("robots", meta.noIndex ? "noindex, nofollow" : "index, follow");
    setMeta("og:type", "website", true);
    setMeta("og:locale", "en_IN", true);
    setMeta("og:url", meta.canonical, true);
    setMeta("og:site_name", SITE.name, true);
    setMeta("og:title", meta.ogTitle, true);
    setMeta("og:description", meta.description, true);
    setMeta("og:image", DEFAULT_OG_IMAGE, true);
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", meta.ogTitle);
    setMeta("twitter:description", meta.description);
    setMeta("twitter:image", DEFAULT_OG_IMAGE);
  }, [meta.canonical, meta.description, meta.keywords, meta.noIndex, meta.ogTitle, meta.title]);
}

export function PageSEO({ seo }: { seo: SeoConfig }) {
  usePageMeta(seo);
  return null;
}

export function DefaultSEO() {
  useLayoutEffect(() => {
    document.documentElement.lang = "en-IN";
    let canonical = document.querySelector(
      'link[rel="canonical"]'
    ) as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = SITE_URL;
  }, []);
  return null;
}
