import { Heart, Compass, Sparkles, Headphones } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { PageSEO } from "@/components/PageSEO";
import { CoverImage } from "@/components/CoverImage";
import { IMAGES } from "@/lib/images";
import { SITE } from "@/lib/site";
import { PAGE_SEO } from "@/lib/seo";

const values = [
  {
    icon: Heart,
    title: "Seva at Heart",
    text: "We serve with the humility of hosts, not merely operators — your comfort is our dharma.",
  },
  {
    icon: Compass,
    title: "Local Insight",
    text: "From Mana Village treks to Tapt Kund rituals, our team guides you with lived knowledge.",
  },
  {
    icon: Sparkles,
    title: "Refined Simplicity",
    text: "Clean lines, warm rooms, and honest pricing — luxury here means peace of mind.",
  },
  {
    icon: Headphones,
    title: "Always Reachable",
    text: `Call ${SITE.phoneDisplay} any hour during season — we answer when pilgrims need us.`,
  },
];

export function AboutPage() {
  return (
    <>
      <PageSEO seo={PAGE_SEO.about} />
      <PageHero
        image={IMAGES.aboutHero}
        title="Our Story"
        subtitle="A Badrinath address built on faith, family tradition, and genuine mountain hospitality."
      />
      <section className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            <div className="space-y-5 text-warm-gray leading-relaxed">
              <p className="text-lg text-midnight font-display">
                Welcome to {SITE.name}
              </p>
              <p>
                Named in devotion to Lord Vishnu&apos;s infinite form, our hotel
                stands as a calm harbour for those who travel the Char Dham path.
                Whether you arrive after hours on mountain roads or by helicopter
                charter, you will find a warm room, hot water, and staff who
                understand the urgency of darshan.
              </p>
              <p>
                Badrinath is not merely a destination — it is a transformation.
                We designed every corner of {SITE.shortName} to respect that
                journey: early wake-up calls, flexible meal timings, and quiet
                hours after evening aarti.
              </p>
              <p>
                Minutes from Badrinath Temple and the Alaknanda ghats, our
                location frees you from traffic worries during peak yatra weeks.
                Walk to Tapt Kund, return for thali, rest deeply — repeat with
                grace.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {IMAGES.aboutGrid.map((src) => (
                <div key={src} className="relative aspect-square overflow-hidden">
                  <CoverImage src={src} alt="" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="py-20 bg-midnight pattern-dots">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Values" title="What Guides Us" light />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.title}
                  className="p-6 border border-saffron/20 bg-midnight-light/50"
                >
                  <Icon className="w-8 h-8 text-saffron-light mb-4" />
                  <h3 className="font-display text-xl text-cream mb-2">
                    {v.title}
                  </h3>
                  <p className="text-cream/65 text-sm">{v.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <section className="py-20 bg-cream">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <SectionHeading
            title="Location Advantages"
            description="Strategically placed for temple visits, river walks, and excursions to Mana and Vasudhara."
          />
          <div className="grid md:grid-cols-3 gap-6 text-left mt-8">
            {[
              {
                title: "Temple Walk",
                body: "Reach Badrinath Temple on foot — ideal when roads are congested during festivals.",
              },
              {
                title: "River & Peaks",
                body: "Alaknanda views and Narayan Parbat backdrop from select rooms and our terrace area.",
              },
              {
                title: "Excursion Hub",
                body: "Base for Mana Village, Charan Paduka trek, and guided Vasudhara Falls journeys.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white p-6 border-t-2 border-saffron shadow-sm"
              >
                <h3 className="font-display text-xl text-midnight">{item.title}</h3>
                <p className="text-warm-gray text-sm mt-3">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
