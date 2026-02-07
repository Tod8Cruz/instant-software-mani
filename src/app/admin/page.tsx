import { auth } from '@/lib/auth/auth';
import { redirect } from 'next/navigation';
import { getOrders } from '@/lib/db/queries';
import { AdminDashboard } from '@/components/admin/AdminDashboard';

export default async function AdminPage() {
  const session = await auth();

  if (!session?.user?.isAdmin) {
    redirect('/');
  }

  const orders = await getOrders(500);

  return <AdminDashboard initialOrders={orders} />;
}
