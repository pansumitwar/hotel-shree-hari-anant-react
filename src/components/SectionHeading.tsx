type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  light?: boolean;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
  align = "center",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-2xl mb-12 ${alignClass}`}>
      {eyebrow && (
        <p
          className={`text-xs tracking-[0.3em] uppercase mb-3 ${
            light ? "text-saffron-light" : "text-saffron"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display text-3xl md:text-4xl font-semibold ${
          light ? "text-cream" : "text-midnight"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 leading-relaxed ${
            light ? "text-cream/75" : "text-warm-gray"
          }`}
        >
          {description}
        </p>
      )}
      <div
        className={`gold-line mt-6 w-16 ${align === "center" ? "mx-auto" : ""}`}
      />
    </div>
  );
}
