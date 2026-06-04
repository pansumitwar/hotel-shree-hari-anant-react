import { Link } from "react-router-dom";
import { MapPin, Phone, Mail } from "lucide-react";
import { SITE } from "@/lib/site";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/rooms", label: "Rooms" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/nearby", label: "Explore" },
  { href: "/booking", label: "Reserve" },
  { href: "/contact", label: "Contact" },
] as const;

export function Footer() {
  return (
    <footer className="mt-auto bg-cream border-t border-midnight/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
          <div>
            <p className="text-warm-gray text-sm mt-4 leading-relaxed max-w-xs">
              Comfortable rooms near Badrinath Temple — hot water, vegetarian
              meals, and care for every pilgrim.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-midnight mb-4">
              Quick links
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-warm-gray hover:text-saffron transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-midnight mb-4">
              Contact
            </p>
            <ul className="space-y-3 text-sm text-warm-gray">
              <li>
                <a
                  href={SITE.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2 hover:text-midnight transition-colors"
                >
                  <MapPin className="w-4 h-4 text-saffron shrink-0 mt-0.5" />
                  <span>
                    {SITE.name}, {SITE.location}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={SITE.phoneTel}
                  className="inline-flex items-center gap-2 hover:text-midnight font-medium transition-colors"
                >
                  <Phone className="w-4 h-4 text-saffron shrink-0" />
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex items-center gap-2 hover:text-midnight transition-colors"
                >
                  <Mail className="w-4 h-4 text-saffron shrink-0" />
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-midnight/10 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-warm-gray">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p>Badrinath, Uttarakhand · India 246422</p>
        </div>
      </div>
    </footer>
  );
}
