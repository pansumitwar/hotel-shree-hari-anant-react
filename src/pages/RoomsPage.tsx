import { Link } from "react-router-dom";
import { Bed, Users, Wind, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { PageSEO } from "@/components/PageSEO";
import { CoverImage } from "@/components/CoverImage";
import { IMAGES } from "@/lib/images";
import { PAGE_SEO } from "@/lib/seo";

const rooms = [
  {
    name: "Deluxe Himalayan",
    capacity: "2–3 guests",
    features: ["Mountain-facing window", "Geyser bathroom", "Room heater", "Daily housekeeping"],
    note: "Our most requested category for couples and senior pilgrims.",
    image: IMAGES.gallery[0].url,
  },
  {
    name: "Standard Comfort",
    capacity: "2 guests",
    features: ["Attached bath with hot water", "Comfortable bedding", "Wi‑Fi access", "Temple walkable distance"],
    note: "Ideal for short Char Dham stops with excellent value.",
    image: IMAGES.gallery[1].url,
  },
  {
    name: "Family Suite",
    capacity: "4–5 guests",
    features: ["Spacious layout", "Extra bedding on request", "Dedicated wardrobe", "Ideal for group yatra"],
    note: "Book early during peak season — limited availability.",
    image: IMAGES.gallery[3].url,
  },
];

export function RoomsPage() {
  return (
    <>
      <PageSEO seo={PAGE_SEO.rooms} />
      <PageHero
        image={IMAGES.hero}
        title="Rooms & Tariffs"
        subtitle="Restful spaces designed for altitude, pilgrimage schedules, and Himalayan weather."
      />
      <section className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Accommodation"
            title="Choose Your Retreat"
            description="Tariffs vary by season and yatra demand. Contact us for current rates and group bookings."
          />
          <div className="space-y-16">
            {rooms.map((room, index) => (
              <article
                key={room.name}
                className={`grid lg:grid-cols-2 gap-10 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div
                  className={`relative aspect-[4/3] overflow-hidden ${
                    index % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <CoverImage src={room.image} alt={room.name} />
                  <div className="absolute inset-0 ring-1 ring-inset ring-midnight/10 pointer-events-none" />
                </div>
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <h3 className="font-display text-3xl text-midnight mb-2">
                    {room.name}
                  </h3>
                  <p className="flex items-center gap-2 text-saffron text-sm font-medium mb-4">
                    <Users className="w-4 h-4" />
                    {room.capacity}
                  </p>
                  <p className="text-warm-gray mb-6">{room.note}</p>
                  <ul className="space-y-2 mb-8">
                    {room.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-2 text-sm text-midnight/80"
                      >
                        <Bed className="w-4 h-4 text-saffron shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/booking"
                    className="inline-flex items-center gap-2 bg-midnight text-cream px-6 py-3 text-sm uppercase tracking-wide hover:bg-midnight-light transition-colors"
                  >
                    Request This Room
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-20 p-8 md:p-12 bg-midnight text-cream flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
            <div className="flex gap-4">
              <Wind className="w-10 h-10 text-saffron-light shrink-0" />
              <div>
                <h3 className="font-display text-xl">Seasonal Note</h3>
                <p className="text-cream/70 text-sm mt-2 max-w-lg">
                  Badrinath experiences heavy snowfall in winter. We operate during
                  the temple season — confirm dates before long-distance travel.
                </p>
              </div>
            </div>
            <Link
              to="/contact"
              className="shrink-0 border border-saffron text-saffron-light px-8 py-3 text-sm uppercase tracking-wide hover:bg-saffron hover:text-midnight transition-colors"
            >
              Ask About Availability
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
