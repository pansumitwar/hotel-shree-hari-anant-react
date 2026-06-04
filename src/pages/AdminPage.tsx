import { AdminDashboard } from "@/components/AdminDashboard";
import { PageSEO } from "@/components/PageSEO";
import { PAGE_SEO } from "@/lib/seo";

export function AdminPage() {
  return (
    <>
      <PageSEO seo={PAGE_SEO.admin} />
      <AdminDashboard />
    </>
  );
}
