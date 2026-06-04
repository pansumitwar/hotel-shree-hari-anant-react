import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { ArrowRight, Phone } from "lucide-react";
import { CoverImage } from "@/components/CoverImage";
import { SITE } from "@/lib/site";
import { IMAGES } from "@/lib/images";

export function HomeHero() {
  const [slide, setSlide] = useState(0);
  const slides = IMAGES.slideshow;

  useEffect(() => {
    const t = setInterval(() => {
      setSlide((s) => (s + 1) % slides.length);
    }, 5500);
    return () => clearInterval(t);
  }, [slides.length]);

  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-midnight">
      {slides.map((s, i) => (
        <div
          key={s.src}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === slide ? "opacity-100" : "opacity-0"
          }`}
        >
          <CoverImage
            src={s.src}
            alt={s.alt}
            className="object-cover scale-105"
            priority={i === 0}
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-br from-midnight/90 via-midnight/70 to-midnight/50" />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-up">
            <p className="text-saffron-light text-xs tracking-[0.35em] uppercase mb-6">
              {SITE.location}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-cream font-semibold leading-[1.1]">
              {SITE.name}
            </h1>
            <p className="mt-6 text-lg text-cream/85 max-w-lg leading-relaxed">
              {SITE.tagline}. Rest in thoughtfully appointed rooms steps from
              the sacred shrine — where mountain silence meets devoted care.
            </p>
            <div className="flex flex-wrap gap-4 mt-10">
              <Link
                to="/booking"
                className="inline-flex items-center gap-2 bg-saffron text-midnight px-8 py-4 font-semibold tracking-wide uppercase text-sm hover:bg-saffron-light transition-colors"
              >
                Reserve Your Stay
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={SITE.phoneTel}
                className="inline-flex items-center gap-2 border border-cream/40 text-cream px-8 py-4 text-sm tracking-wide uppercase hover:border-saffron-light hover:text-saffron-light transition-colors"
              >
                <Phone className="w-4 h-4" />
                {SITE.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="hidden lg:block border-l border-saffron/30 pl-10">
            <p className="text-xs tracking-[0.25em] uppercase text-saffron mb-4">
              Near Badrinath Temple
            </p>
            <ul className="space-y-4 text-cream/85 text-sm">
              <li className="flex gap-3">
                <span className="text-saffron font-semibold">01</span>
                <span>Walking distance to Badrinath Temple & Tapt Kund</span>
              </li>
              <li className="flex gap-3">
                <span className="text-saffron font-semibold">02</span>
                <span>24/7 hot water & vegetarian dining for pilgrims</span>
              </li>
              <li className="flex gap-3">
                <span className="text-saffron font-semibold">03</span>
                <span>Guidance for Mana, Vasudhara & Char Dham travel</span>
              </li>
            </ul>
            <div className="flex gap-2 mt-10">
              {slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setSlide(i)}
                  className={`h-1 transition-all ${
                    i === slide ? "w-10 bg-saffron" : "w-4 bg-cream/30"
                  }`}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 gold-line" />
    </section>
  );
}
