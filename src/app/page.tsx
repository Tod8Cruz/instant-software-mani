import { Brand } from '@/components/home/Brand';
import { ProductList } from '@/components/home/ProductList';
import { Footer } from '@/components/shared/Footer';

export default function HomePage() {
  return (
    <div className="wrap">
      <Brand />
      <ProductList />
      <Footer />
    </div>
  );
}
