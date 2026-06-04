import { CoverImage } from "@/components/CoverImage";

type PageHeroProps = {
  image: string;
  title: string;
  subtitle: string;
};

export function PageHero({ image, title, subtitle }: PageHeroProps) {
  return (
    <section className="relative h-[45vh] min-h-[320px] max-h-[480px] overflow-hidden">
      <CoverImage src={image} alt="" priority />
      <div className="absolute inset-0 bg-gradient-to-r from-midnight/85 via-midnight/60 to-midnight/40" />
      <div className="absolute inset-0 pattern-dots opacity-40" />
      <div className="relative h-full flex flex-col justify-end max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 pt-28">
        <p className="text-saffron text-xs tracking-[0.3em] uppercase mb-3">
          Badrinath · Uttarakhand
        </p>
        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-cream font-semibold">
          {title}
        </h1>
        <p className="text-cream/80 mt-3 max-w-xl text-lg">{subtitle}</p>
        <div className="gold-line mt-8 w-24" />
      </div>
    </section>
  );
}
