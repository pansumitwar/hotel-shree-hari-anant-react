import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { GalleryGrid } from "@/components/GalleryGrid";
import { PageSEO } from "@/components/PageSEO";
import { IMAGES } from "@/lib/images";
import { PAGE_SEO } from "@/lib/seo";

export function GalleryPage() {
  return (
    <>
      <PageSEO seo={PAGE_SEO.gallery} />
      <PageHero
        image={IMAGES.galleryHero}
        title="Visual Journey"
        subtitle="Rooms, vistas, and the sacred landscape that surrounds our doors."
      />
      <section className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Gallery"
            title="Rooms & Himalayan Views"
            description="A glimpse of our accommodation and the sacred landscapes surrounding Badrinath."
          />
          <GalleryGrid />
        </div>
      </section>
      <section className="py-20 bg-midnight">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionHeading
            eyebrow="Video"
            title="Room Walkthrough"
            description="Take a virtual tour of our rooms and see the comfort awaiting you in Badrinath."
            light
          />
          <div className="aspect-video bg-midnight-light border border-saffron/20 overflow-hidden">
            <video
              controls
              playsInline
              className="w-full h-full object-contain bg-black"
              poster={IMAGES.videoPoster}
              preload="metadata"
              aria-label="Virtual room tour at Hotel Shree Hari Anant"
            >
              <source src={IMAGES.galleryVideo} type="video/mp4" />
              <source src={IMAGES.galleryVideo} type="video/quicktime" />
              Your browser does not support video playback.
            </video>
          </div>
        </div>
      </section>
    </>
  );
}
