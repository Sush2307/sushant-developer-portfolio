import { requireAdminOrRedirect } from "@/lib/auth";
import { getAdminDashboardData } from "@/lib/portfolio-data";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const admin = await requireAdminOrRedirect();
  const data = await getAdminDashboardData();

  return <AdminDashboardClient initialData={data} adminEmail={admin.email} />;
}
