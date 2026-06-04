import { SITE } from "./site";

const DEFAULT_SITE_URL = "https://hotelshreeharianant.com";

export function resolveSiteUrl(url?: string): string {
  const envUrl =
    typeof import.meta !== "undefined" && import.meta.env
      ? import.meta.env.VITE_SITE_URL
      : undefined;
  const raw = url || envUrl || DEFAULT_SITE_URL;
  return raw.replace(/\/$/, "");
}

export const SITE_URL = resolveSiteUrl();

export const DEFAULT_OG_IMAGE = "https://i.postimg.cc/fW6dCFKQ/Image01.jpg";

export const SITE_KEYWORDS = [
  "Hotel Shree Hari Anant",
  "hotel shree hari anant badrinath",
  "shree hari anant hotel",
  "badrinath hotel",
  "hotel near badrinath temple",
  "best hotel badrinath",
  "budget hotel badrinath",
  "pilgrim hotel badrinath",
  "badrinath accommodation",
  "char dham hotel",
  "hotel in badrinath uttarakhand",
  "badrinath room booking",
  "badrinath hotel booking",
  "himalayan hotel badrinath",
] as const;

export type PageSeoKey = keyof typeof PAGE_SEO;

type PageSeoInput = {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
};

export function getPageMeta(
  { title, description, path, noIndex = false }: PageSeoInput,
  siteUrl: string = SITE_URL
) {
  const canonical = `${siteUrl}${path === "/" ? "" : path}`;
  const ogTitle = path === "/" ? title : `${title} | ${SITE.name}`;
  const keywords = SITE_KEYWORDS.join(", ");

  return {
    title: path === "/" ? title : `${title} | ${SITE.name}`,
    description,
    canonical,
    ogTitle,
    keywords,
    noIndex,
  };
}

export const PAGE_SEO = {
  home: {
    title:
      "Hotel Shree Hari Anant Badrinath | Best Hotel Near Badrinath Temple — Book Now",
    description:
      "Hotel Shree Hari Anant — premium stay in Badrinath near the temple. Hot water, Wi‑Fi, parking, vegetarian meals. Book rooms for Char Dham yatra. Call +91 75790 00878.",
    path: "/",
  },
  rooms: {
    title: "Rooms & Tariffs",
    description:
      "Deluxe, standard, and family rooms at Hotel Shree Hari Anant Badrinath. Geyser bathrooms, mountain views, fair tariffs for pilgrims. Reserve online.",
    path: "/rooms",
  },
  about: {
    title: "About Us",
    description:
      "Discover Hotel Shree Hari Anant — devoted hospitality for Badrinath pilgrims. Prime location, clean rooms, experienced staff, and Char Dham guidance.",
    path: "/about",
  },
  gallery: {
    title: "Photo Gallery",
    description:
      "View rooms, amenities, and Himalayan scenery at Hotel Shree Hari Anant Badrinath — your stay near Badrinath Temple.",
    path: "/gallery",
  },
  nearby: {
    title: "Nearby Places",
    description:
      "Explore Badrinath Temple, Mana Village, Tapt Kund, Vasudhara Falls, and Charan Paduka — all near Hotel Shree Hari Anant.",
    path: "/nearby",
  },
  booking: {
    title: "Book a Room",
    description:
      "Reserve your room at Hotel Shree Hari Anant Badrinath. Submit dates online — we confirm by phone. Near Badrinath Temple.",
    path: "/booking",
  },
  contact: {
    title: "Contact",
    description:
      "Contact Hotel Shree Hari Anant Badrinath: +91 75790 00878, email, Google Maps location, check-in times. 24/7 support in season.",
    path: "/contact",
  },
  admin: {
    title: "Admin",
    description: "Booking administration",
    path: "/admin",
    noIndex: true,
  },
} as const;

export const SITEMAP_ROUTES = [
  { path: "", priority: "1.0", changefreq: "weekly" },
  { path: "/rooms", priority: "0.9", changefreq: "monthly" },
  { path: "/booking", priority: "0.95", changefreq: "weekly" },
  { path: "/about", priority: "0.8", changefreq: "monthly" },
  { path: "/gallery", priority: "0.75", changefreq: "monthly" },
  { path: "/nearby", priority: "0.8", changefreq: "monthly" },
  { path: "/contact", priority: "0.85", changefreq: "monthly" },
] as const;
