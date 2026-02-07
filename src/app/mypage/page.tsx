import { auth } from '@/lib/auth/auth';
import { redirect } from 'next/navigation';
import { getUserByEmail, getOrdersByUserId } from '@/lib/db/queries';
import { MyPageDashboard } from '@/components/mypage/MyPageDashboard';

export default async function MyPage() {
  const session = await auth();

  if (!session?.user?.email) {
    redirect('/login');
  }

  const user = await getUserByEmail(session.user.email);
  if (!user) {
    redirect('/login');
  }

  const orders = await getOrdersByUserId(user.id);

  return <MyPageDashboard orders={orders} userName={user.name || session.user.name || ''} />;
}
