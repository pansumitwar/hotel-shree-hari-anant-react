import { Link } from "react-router-dom";
import { Clock, MapPin, Navigation } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { PageSEO } from "@/components/PageSEO";
import { CoverImage } from "@/components/CoverImage";
import { IMAGES } from "@/lib/images";
import { SITE } from "@/lib/site";
import { PAGE_SEO } from "@/lib/seo";

const places = [
  {
    name: "Badrinath Temple",
    distance: "0.5 km",
    time: "6 min walk",
    description:
      "The Char Dham jewel dedicated to Lord Badri Narayan. Our staff can advise on darshan queues and morning aarti timings.",
    image: "https://i.postimg.cc/VLZk4b1T/Image03.jpg",
    mapUrl: "https://maps.app.goo.gl/2vQMVPWZvizwfNTi9",
  },
  {
    name: "Mana Village",
    distance: "3 km",
    time: "15 min drive",
    description:
      "India's last village before Tibet — Vyas Gufa, Ganesh Gufa, and the origin of the Saraswati river.",
    image: "https://i.postimg.cc/vmPRwC8K/mana-village.jpg",
    mapUrl: "https://maps.app.goo.gl/rXFwe1wDgtCX7x9W6",
  },
  {
    name: "Tapt Kund",
    distance: "0.3 km",
    time: "4 min walk",
    description:
      "Natural thermal springs where pilgrims bathe before temple entry — warm water year-round.",
    image: "https://i.postimg.cc/Pq6Gn0f6/Tapt-Kund.jpg",
    mapUrl: "https://maps.app.goo.gl/4c78j9tSDcyYQH4DA",
  },
  {
    name: "Vasudhara Falls",
    distance: "9 km",
    time: "3–4 hr trek",
    description:
      "A 400-foot cascade amid alpine meadows. Legend says pure-hearted visitors feel the mist; others stay dry.",
    image: "https://i.postimg.cc/Rh4w1pK7/vasudhara-falls.jpg",
    mapUrl: "https://maps.app.goo.gl/zzd44vHYC83JEs4y5",
  },
  {
    name: "Charan Paduka",
    distance: "2.5 km",
    time: "1 hr trek",
    description:
      "Sacred footprints of Vishnu at 3,380 m — sweeping views over Badrinath town and the valley.",
    image: "https://i.postimg.cc/VsChKJMm/charan-paduka.jpg",
    mapUrl: "https://maps.app.goo.gl/XNaxZj3EkRMGUuQWA",
  },
];

export function NearbyPage() {
  return (
    <>
      <PageSEO seo={PAGE_SEO.nearby} />
      <PageHero
        image={IMAGES.nearbyHero}
        title="Sacred Surroundings"
        subtitle="Temples, villages, and trails that define the Badrinath pilgrimage."
      />
      <section className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Explore"
            title="From Our Doorstep"
            description={`${SITE.shortName} is your base camp for darshan days and adventure treks alike.`}
          />
          <div className="space-y-20">
            {places.map((place, index) => (
              <article
                key={place.name}
                className="grid lg:grid-cols-5 gap-8 items-center"
              >
                <div
                  className={`lg:col-span-2 relative aspect-[4/3] overflow-hidden ${
                    index % 2 === 1 ? "lg:order-2 lg:col-start-4" : ""
                  }`}
                >
                  <CoverImage src={place.image} alt={place.name} />
                </div>
                <div
                  className={`lg:col-span-3 ${
                    index % 2 === 1 ? "lg:order-1 lg:col-start-1" : ""
                  }`}
                >
                  <span className="text-xs tracking-[0.2em] uppercase text-saffron">
                    Attraction {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-3xl text-midnight mt-2 mb-4">
                    {place.name}
                  </h3>
                  <div className="flex flex-wrap gap-6 text-sm mb-4">
                    <span className="flex items-center gap-2 text-midnight font-medium">
                      <Navigation className="w-4 h-4 text-saffron" />
                      {place.distance}
                    </span>
                    <span className="flex items-center gap-2 text-warm-gray">
                      <Clock className="w-4 h-4" />
                      {place.time}
                    </span>
                  </div>
                  <p className="text-warm-gray leading-relaxed mb-6">
                    {place.description}
                  </p>
                  <a
                    href={place.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-midnight hover:text-saffron transition-colors uppercase tracking-wide"
                  >
                    <MapPin className="w-4 h-4" />
                    Directions
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 bg-midnight text-center">
        <div className="max-w-2xl mx-auto px-4">
          <p className="text-cream/80 mb-6">
            Need a local guide or packed lunch for trekking? Our front desk arranges
            trusted partners.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={SITE.phoneTel}
              className="bg-saffron text-midnight px-8 py-3 text-sm font-semibold uppercase tracking-wide"
            >
              Call for Guidance
            </a>
            <Link
              to="/booking"
              className="border border-cream/30 text-cream px-8 py-3 text-sm uppercase tracking-wide hover:border-saffron-light"
            >
              Reserve Stay
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
