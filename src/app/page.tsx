import { Brand } from '@/components/home/Brand';
import { ProductList } from '@/components/home/ProductList';
import { Footer } from '@/components/shared/Footer';
import { getActiveProducts } from '@/lib/db/product-queries';
import { dbProductToProduct } from '@/types/product';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const dbProducts = await getActiveProducts();
  const products = dbProducts.map(dbProductToProduct);

  return (
    <div className="wrap">
      <Brand />
      <ProductList products={products} />
      <Footer />
    </div>
  );
}
