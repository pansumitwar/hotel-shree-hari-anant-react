import { BRAND } from "./brand";
import { SITE } from "./site";
import { resolveSiteUrl, DEFAULT_OG_IMAGE } from "./seo";

function brandUrl(siteUrl: string, path: string): string {
  return `${siteUrl}${path}`;
}

export function getHotelJsonLd(siteUrl = resolveSiteUrl()) {
  return {
    "@context": "https://schema.org",
    "@type": "Hotel",
    "@id": `${siteUrl}/#hotel`,
    name: SITE.name,
    alternateName: SITE.shortName,
    description:
      "Hotel Shree Hari Anant offers comfortable accommodation in Badrinath, Uttarakhand — walking distance to Badrinath Temple with hot water, Wi‑Fi, parking, and pure vegetarian dining.",
    url: siteUrl,
    logo: brandUrl(siteUrl, BRAND.icon),
    image: [brandUrl(siteUrl, BRAND.icon), DEFAULT_OG_IMAGE],
    telephone: SITE.phoneTel,
    email: SITE.email,
    priceRange: "₹₹",
    checkinTime: "12:00",
    checkoutTime: "11:00",
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.name,
      addressLocality: "Badrinath",
      addressRegion: "Uttarakhand",
      postalCode: "246422",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 30.737462,
      longitude: 79.496421,
    },
    hasMap: SITE.mapsUrl,
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Hot Water", value: true },
      { "@type": "LocationFeatureSpecification", name: "Free WiFi", value: true },
      { "@type": "LocationFeatureSpecification", name: "Parking", value: true },
      { "@type": "LocationFeatureSpecification", name: "Vegetarian Restaurant", value: true },
    ],
    starRating: {
      "@type": "Rating",
      ratingValue: "4.8",
      bestRating: "5",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      reviewCount: "85",
      bestRating: "5",
      worstRating: "1",
    },
  };
}

export function getWebSiteJsonLd(siteUrl = resolveSiteUrl()) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: SITE.name,
    url: siteUrl,
    description: SITE.tagline,
    inLanguage: "en-IN",
    publisher: { "@id": `${siteUrl}/#hotel` },
  };
}

export function getLodgingBusinessJsonLd(siteUrl = resolveSiteUrl()) {
  return {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: SITE.name,
    url: siteUrl,
    telephone: SITE.phoneTel,
    image: brandUrl(siteUrl, BRAND.icon),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Badrinath",
      addressRegion: "Uttarakhand",
      addressCountry: "IN",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
  };
}

export function getFaqJsonLd(siteUrl = resolveSiteUrl()) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "When is Badrinath Temple open?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Badrinath Temple is typically open from May to November each year. Dates vary annually — confirm official announcements before travel.",
        },
      },
      {
        "@type": "Question",
        name: "Does Hotel Shree Hari Anant provide parking?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, complimentary parking is available for guests arriving by car or hired taxi.",
        },
      },
      {
        "@type": "Question",
        name: "Is the kitchen vegetarian?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Hotel Shree Hari Anant serves pure vegetarian meals suitable for pilgrims.",
        },
      },
      {
        "@type": "Question",
        name: "How do I book a room?",
        acceptedAnswer: {
          "@type": "Answer",
          text: `Submit the reservation form at ${siteUrl}/booking or call ${SITE.phoneDisplay}. Our team confirms availability by phone.`,
        },
      },
    ],
  };
}

export function getAllJsonLd(siteUrl = resolveSiteUrl()) {
  return [
    getHotelJsonLd(siteUrl),
    getWebSiteJsonLd(siteUrl),
    getLodgingBusinessJsonLd(siteUrl),
    getFaqJsonLd(siteUrl),
  ];
}
