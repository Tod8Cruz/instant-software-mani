import { auth } from '@/lib/auth/auth';
import { redirect } from 'next/navigation';
import { getAllProducts } from '@/lib/db/product-queries';
import { AdminProductList } from '@/components/admin/AdminProductList';

export default async function AdminProductsPage() {
  const session = await auth();

  if (!session?.user?.isAdmin) {
    redirect('/');
  }

  const products = await getAllProducts();

  return <AdminProductList initialProducts={products} />;
}
