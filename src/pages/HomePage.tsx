import { Link } from "react-router-dom";
import {
  Mountain,
  Flame,
  MapPinned,
  Shield,
  Droplets,
  Wifi,
  Car,
  UtensilsCrossed,
  ArrowRight,
} from "lucide-react";
import { HomeHero } from "@/components/HomeHero";
import { StatsBar } from "@/components/StatsBar";
import { SectionHeading } from "@/components/SectionHeading";
import { PageSEO } from "@/components/PageSEO";
import { CoverImage } from "@/components/CoverImage";
import { PAGE_SEO } from "@/lib/seo";
import { IMAGES } from "@/lib/images";
import { SITE } from "@/lib/site";

const experiences = [
  {
    icon: Mountain,
    title: "Panoramic Himalayas",
    text: "Wake to snow-lined peaks and the hush of the Alaknanda valley from your window.",
  },
  {
    icon: Flame,
    title: "Pilgrim-First Care",
    text: "Early darshan support, packed breakfast options, and guidance for temple timings.",
  },
  {
    icon: MapPinned,
    title: "Temple Proximity",
    text: "A short walk to Badrinath Temple — no transport stress during peak season.",
  },
  {
    icon: Shield,
    title: "Trusted Hospitality",
    text: "Spotless linens, geysers in every bath, and staff who know the Char Dham route.",
  },
];

const amenities = [
  { icon: Droplets, title: "Geyser Hot Water", desc: "Essential comfort in high-altitude cold." },
  { icon: Wifi, title: "Complimentary Wi‑Fi", desc: "Stay connected with family during yatra." },
  { icon: Car, title: "Vehicle Parking", desc: "Secure space for cars and tour coaches." },
  { icon: UtensilsCrossed, title: "Sattvic Dining", desc: "North & South Indian vegetarian meals." },
];

const testimonials = [
  {
    quote:
      "Impeccably clean rooms and the staff arranged our temple visit at dawn. Felt truly cared for.",
    author: "Rajesh M.",
    from: "Mumbai · May 2025",
  },
  {
    quote:
      "Best hot water pressure we found in Badrinath. Restaurant thali was wholesome after the trek.",
    author: "Priya S.",
    from: "Bangalore · June 2025",
  },
  {
    quote:
      "Location is unbeatable — walked to temple in minutes. Booking was confirmed on phone quickly.",
    author: "Amit K.",
    from: "Delhi · September 2025",
  },
];

const faqs = [
  {
    q: "When is Badrinath Temple open?",
    a: "Typically May–November (dates vary yearly). We recommend confirming official temple announcements before travel.",
  },
  {
    q: "Do you provide parking?",
    a: "Yes, complimentary parking is available for guests travelling by car or hired taxi.",
  },
  {
    q: "Is the kitchen fully vegetarian?",
    a: "Absolutely. Our kitchen serves pure vegetarian meals suitable for pilgrims.",
  },
];

export function HomePage() {
  return (
    <>
      <PageSEO seo={PAGE_SEO.home} />
      <HomeHero />
      <StatsBar />

      <section className="py-20 md:py-28 bg-cream pattern-dots">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="The Experience"
            title="Hospitality Woven with Devotion"
            description="At Hotel Shree Hari Anant, we honour the pilgrim’s journey with rest that restores body and spirit — without compromising modern comfort."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {experiences.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="group bg-white p-8 border border-midnight/5 hover:border-saffron/40 transition-colors shadow-sm"
                >
                  <div className="w-10 h-10 flex items-center justify-center bg-midnight text-saffron mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-xl text-midnight mb-2">
                    {item.title}
                  </h3>
                  <p className="text-warm-gray text-sm leading-relaxed">
                    {item.text}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 bg-midnight text-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <SectionHeading
                eyebrow="Amenities"
                title="Comfort for the High Himalayas"
                description="Every detail is chosen for altitude, weather, and the rhythm of darshan days."
                light
                align="left"
              />
              <ul className="space-y-5">
                {amenities.map((a) => {
                  const Icon = a.icon;
                  return (
                    <li key={a.title} className="flex gap-4">
                      <span className="w-10 h-10 shrink-0 flex items-center justify-center border border-saffron/40 text-saffron-light">
                        <Icon className="w-5 h-5" />
                      </span>
                      <div>
                        <h3 className="font-semibold text-cream">{a.title}</h3>
                        <p className="text-cream/65 text-sm mt-0.5">{a.desc}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <Link
                to="/rooms"
                className="inline-flex items-center gap-2 mt-10 text-saffron-light hover:text-saffron text-sm tracking-wide uppercase font-semibold"
              >
                View room categories
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {IMAGES.amenitiesGrid.map((src, i) => (
                <div
                  key={`${src}-${i}`}
                  className={`relative overflow-hidden ${
                    i === 0 ? "col-span-2 aspect-[2/1]" : "aspect-square"
                  }`}
                >
                  <CoverImage
                    src={src}
                    alt="Hotel amenities and Badrinath views"
                    className="object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Guest Voices" title="What Travellers Say" />
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t) => (
              <blockquote
                key={t.author}
                className="border-t-4 border-saffron pt-8 px-2"
              >
                <p className="text-midnight/90 italic leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="mt-6">
                  <cite className="not-italic font-semibold text-midnight">
                    {t.author}
                  </cite>
                  <p className="text-xs text-warm-gray mt-1">{t.from}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-cream">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="FAQ" title="Before You Arrive" />
          <dl className="space-y-6">
            {faqs.map((f) => (
              <div
                key={f.q}
                className="bg-white p-6 border-l-4 border-saffron shadow-sm"
              >
                <dt className="font-display text-lg text-midnight">{f.q}</dt>
                <dd className="mt-2 text-warm-gray text-sm leading-relaxed">
                  {f.a}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-midnight via-midnight-light to-midnight text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="font-display text-3xl md:text-4xl text-cream mb-4">
            Begin Your Badrinath Sojourn
          </h2>
          <p className="text-cream/75 mb-8">
            Limited rooms during peak yatra season — reserve early or call{" "}
            {SITE.phoneDisplay}.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/booking"
              className="bg-saffron text-midnight px-10 py-4 font-semibold uppercase tracking-wide text-sm hover:bg-saffron-light transition-colors"
            >
              Online Reservation
            </Link>
            <a
              href={SITE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-cream/30 text-cream px-10 py-4 text-sm uppercase tracking-wide hover:border-saffron-light transition-colors"
            >
              Open in Maps
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
