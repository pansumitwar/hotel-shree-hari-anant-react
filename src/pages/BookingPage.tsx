import { PageHero } from "@/components/PageHero";
import { BookingForm } from "@/components/BookingForm";
import { PageSEO } from "@/components/PageSEO";
import { IMAGES } from "@/lib/images";
import { PAGE_SEO } from "@/lib/seo";

export function BookingPage() {
  return (
    <>
      <PageSEO seo={PAGE_SEO.booking} />
      <PageHero
        image={IMAGES.bookingHero}
        title="Reserve Your Stay"
        subtitle="Submit your dates — our team confirms availability by phone, usually within a few hours."
      />
      <section className="py-20 md:py-28">
        <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white shadow-xl border border-midnight/5 p-8 md:p-12">
            <h2 className="font-display text-2xl text-midnight text-center mb-2">
              Reservation Request
            </h2>
            <p className="text-center text-warm-gray text-sm mb-8">
              No payment online — we&apos;ll call you to confirm rates and
              availability.
            </p>
            <BookingForm />
          </div>
        </div>
      </section>
    </>
  );
}
