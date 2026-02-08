import { auth } from '@/lib/auth/auth';
import { redirect } from 'next/navigation';
import { getProductById } from '@/lib/db/product-queries';
import { AdminProductForm } from '@/components/admin/AdminProductForm';

export default async function AdminProductEditPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ duplicate?: string }>;
}) {
  const session = await auth();

  if (!session?.user?.isAdmin) {
    redirect('/');
  }

  const { id } = await params;
  const { duplicate } = await searchParams;

  if (id === 'new') {
    if (duplicate) {
      const source = await getProductById(duplicate);
      if (source) {
        return <AdminProductForm mode="create" duplicateFrom={source} />;
      }
    }
    return <AdminProductForm mode="create" />;
  }

  const product = await getProductById(id);
  if (!product) {
    redirect('/admin/products');
  }

  return <AdminProductForm mode="edit" product={product} />;
}
