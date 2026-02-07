import { getOrders } from '@/lib/db/queries';
import { AdminDashboard } from '@/components/admin/AdminDashboard';

export default async function AdminPage() {
  const orders = await getOrders(500);

  return <AdminDashboard initialOrders={orders} />;
}
