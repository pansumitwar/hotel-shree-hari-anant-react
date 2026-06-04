import { SITE } from "./site";
import { SITE_URL } from "./seo";

/** Brand assets in /public */
export const BRAND = {
  icon: "/logo-icon.svg",
  logo: "/logo.svg",
  logoLight: "/logo-light.svg",
  favicon: "/favicon.svg",
  logoAlt: `${SITE.name} logo`,
} as const;

export function absoluteBrandUrl(path: string): string {
  return `${SITE_URL}${path}`;
}
