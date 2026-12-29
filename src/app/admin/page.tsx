import { redirect } from "next/navigation";
import { getServerAdminSession } from "@/lib/auth";
import {
  getCategories,
  getDashboardAnalytics,
  getEnquiries,
  getLeads,
  getProperties,
  getSiteSettings,
  getTestimonials,
} from "@/lib/db";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getServerAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const [analytics, properties, categories, enquiries, leads, testimonials, settings] =
    await Promise.all([
      getDashboardAnalytics(),
      getProperties(),
      getCategories(true),
      getEnquiries(),
      getLeads(),
      getTestimonials(false),
      getSiteSettings(),
    ]);

  return (
    <AdminDashboardClient
      adminName={session.name}
      adminEmail={session.email}
      initialAnalytics={analytics}
      initialProperties={properties}
      initialCategories={categories}
      initialEnquiries={enquiries}
      initialLeads={leads}
      initialTestimonials={testimonials}
      initialSettings={settings}
    />
  );
}
