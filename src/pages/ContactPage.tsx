import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { PageSEO } from "@/components/PageSEO";
import { SITE } from "@/lib/site";
import { IMAGES } from "@/lib/images";
import { PAGE_SEO } from "@/lib/seo";

export function ContactPage() {
  return (
    <>
      <PageSEO seo={PAGE_SEO.contact} />
      <PageHero
        image={IMAGES.contactHero}
        title="Contact Us"
        subtitle="Questions about rooms, groups, or yatra logistics — we're here to help."
      />
      <section className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14">
            <div className="space-y-6">
              {[
                {
                  icon: MapPin,
                  title: "Address",
                  content: (
                    <>
                      {SITE.name}
                      <br />
                      {SITE.location}
                      <br />
                      India — 246422
                    </>
                  ),
                  href: SITE.mapsUrl,
                },
                {
                  icon: Phone,
                  title: "Phone",
                  content: SITE.phoneDisplay,
                  href: SITE.phoneTel,
                  sub: "Available 24/7 during temple season",
                },
                {
                  icon: Mail,
                  title: "Email",
                  content: SITE.email,
                  href: `mailto:${SITE.email}`,
                  sub: "We reply within one business day",
                },
                {
                  icon: Clock,
                  title: "Check-in / Check-out",
                  content: (
                    <>
                      Check-in: {SITE.checkIn}
                      <br />
                      Check-out: {SITE.checkOut}
                    </>
                  ),
                },
              ].map((item) => {
                const Icon = item.icon;
                const inner = (
                  <div className="flex gap-4 p-6 bg-white border-l-4 border-saffron shadow-sm">
                    <div className="w-12 h-12 bg-midnight flex items-center justify-center shrink-0">
                      <Icon className="w-6 h-6 text-saffron-light" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg text-midnight">
                        {item.title}
                      </h3>
                      <p className="text-warm-gray mt-1">{item.content}</p>
                      {item.sub && (
                        <p className="text-xs text-warm-gray/80 mt-2">{item.sub}</p>
                      )}
                    </div>
                  </div>
                );
                return item.href ? (
                  <a
                    key={item.title}
                    href={item.href}
                    target={item.title === "Address" ? "_blank" : undefined}
                    rel={item.title === "Address" ? "noopener noreferrer" : undefined}
                    className="block hover:opacity-90 transition-opacity"
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={item.title}>{inner}</div>
                );
              })}
            </div>
            <div className="min-h-[420px] bg-midnight-light border border-midnight/10 flex flex-col items-center justify-center p-8 text-center">
              <MapPin className="w-12 h-12 text-saffron mb-4" />
              <h3 className="font-display text-2xl text-cream mb-3">
                Find Us on Google Maps
              </h3>
              <p className="text-cream/70 text-sm mb-6 max-w-sm">
                Tap below for turn-by-turn directions to {SITE.shortName}.
              </p>
              <a
                href={SITE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-saffron text-midnight px-8 py-3 text-sm font-semibold uppercase tracking-wide hover:bg-saffron-light transition-colors"
              >
                Open Location
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16 bg-midnight text-center">
        <h2 className="font-display text-3xl text-cream mb-4">Ready to Book?</h2>
        <Link
          to="/booking"
          className="inline-block bg-saffron text-midnight px-10 py-4 font-semibold uppercase tracking-wide text-sm hover:bg-saffron-light"
        >
          Reserve Online
        </Link>
      </section>
    </>
  );
}
