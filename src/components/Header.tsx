import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Logo } from "@/components/Logo";
import { SITE } from "@/lib/site";

const links = [
  { href: "/", label: "Home" },
  { href: "/rooms", label: "Rooms" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/nearby", label: "Explore" },
  { href: "/booking", label: "Reserve" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isHome = pathname === "/";
  const darkNav = scrolled || !isHome;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        darkNav
          ? "bg-midnight/95 backdrop-blur-md shadow-lg border-b border-saffron/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 py-3">
          <Logo variant="icon" theme="light" size="md" />

          <nav className="hidden lg:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`text-sm tracking-wide uppercase transition-colors relative py-1 ${
                  pathname === link.href
                    ? "text-saffron-light after:absolute after:bottom-0 after:left-0 after:right-0 after:h-px after:bg-saffron"
                    : darkNav
                      ? "text-cream/80 hover:text-saffron-light"
                      : "text-cream/90 hover:text-saffron-light"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={SITE.phoneTel}
              className="inline-flex items-center gap-2 bg-saffron text-midnight px-5 py-2.5 text-sm font-semibold tracking-wide uppercase hover:bg-saffron-light transition-colors"
            >
              <Phone className="w-4 h-4" />
              Call
            </a>
          </nav>

          <button
            type="button"
            className="lg:hidden p-2 text-cream"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-midnight border-t border-saffron/20 px-4 py-6 space-y-4">
          <div className="flex justify-center pb-4 border-b border-saffron/20">
            <Logo variant="icon" theme="light" size="md" />
          </div>
          {links.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={`block text-lg font-display ${
                pathname === link.href ? "text-saffron-light" : "text-cream/90"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={SITE.phoneTel}
            className="flex items-center justify-center gap-2 w-full bg-saffron text-midnight py-3 font-semibold"
          >
            <Phone className="w-4 h-4" />
            {SITE.phoneDisplay}
          </a>
        </div>
      )}
    </header>
  );
}
