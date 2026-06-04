import { Link } from "react-router-dom";
import { PageSEO } from "@/components/PageSEO";

export function NotFoundPage() {
  return (
    <>
      <PageSEO
        seo={{
          title: "Page Not Found",
          description: "The page you requested could not be found.",
          path: "/404",
          noIndex: true,
        }}
      />
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 py-24 text-center">
        <h1 className="font-display text-5xl text-midnight">404</h1>
        <p className="text-warm-gray mt-4 mb-8">This page does not exist.</p>
        <Link
          to="/"
          className="bg-midnight text-cream px-8 py-3 text-sm uppercase tracking-wide"
        >
          Back to Home
        </Link>
      </div>
    </>
  );
}
