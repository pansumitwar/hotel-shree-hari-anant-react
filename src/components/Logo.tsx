import { Link } from "react-router-dom";
import { BRAND } from "@/lib/brand";
import { SITE } from "@/lib/site";

type LogoProps = {
  variant?: "icon" | "full";
  theme?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  showWordmark?: boolean;
  className?: string;
  linkToHome?: boolean;
};

const iconSizes = { sm: 40, md: 48, lg: 56 } as const;

const fullDimensions = {
  sm: { width: 200, height: 49 },
  md: { width: 240, height: 59 },
  lg: { width: 280, height: 68 },
} as const;

export function Logo({
  variant = "icon",
  theme = "dark",
  size = "md",
  showWordmark = true,
  className = "",
  linkToHome = true,
}: LogoProps) {
  const iconPx = iconSizes[size];
  const full = fullDimensions[size];

  const content =
    variant === "full" ? (
      <img
        src={theme === "light" ? BRAND.logoLight : BRAND.logo}
        alt={BRAND.logoAlt}
        width={full.width}
        height={full.height}
        className={`block h-auto max-w-full ${className}`}
        style={{ width: full.width, maxWidth: "100%" }}
      />
    ) : (
      <span className={`inline-flex items-center gap-3 ${className}`}>
        <img
          src={BRAND.icon}
          alt={BRAND.logoAlt}
          width={iconPx}
          height={iconPx}
          className="shrink-0 rounded-sm"
          style={{ width: iconPx, height: iconPx }}
        />
        {showWordmark && (
          <span className="hidden sm:block text-left">
            <span
              className={`block font-display text-lg leading-tight font-semibold tracking-wide ${
                theme === "light" ? "text-cream" : "text-midnight"
              }`}
            >
              {SITE.shortName}
            </span>
            <span
              className={`block text-xs tracking-[0.2em] uppercase ${
                theme === "light" ? "text-saffron-light/90" : "text-saffron"
              }`}
            >
              Badrinath
            </span>
          </span>
        )}
      </span>
    );

  if (linkToHome) {
    return (
      <Link
        to="/"
        className="group inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron rounded-sm"
      >
        {content}
      </Link>
    );
  }

  return content;
}
