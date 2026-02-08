import { notFound } from 'next/navigation';
import { getProductById } from '@/lib/db/product-queries';
import { dbProductToProduct } from '@/types/product';
import { EditorPageClient } from '@/components/editor/EditorPageClient';

interface EditorPageProps {
  params: Promise<{
    productId: string;
  }>;
}

export default async function EditorPage({ params }: EditorPageProps) {
  const { productId } = await params;

  const dbProduct = await getProductById(productId);
  if (!dbProduct || !dbProduct.is_active) {
    notFound();
  }

  const product = dbProductToProduct(dbProduct);

  return <EditorPageClient product={product} />;
}
