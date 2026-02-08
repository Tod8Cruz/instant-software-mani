'use client';

import { Product } from '@/types/product';
import { ProductCard } from './ProductCard';

interface ProductListProps {
  products: Product[];
}

export function ProductList({ products }: ProductListProps) {
  return (
    <div className="flex flex-wrap justify-center gap-[50px] w-full max-w-[1000px] py-5 md:gap-[15px] md:p-2.5 md:items-start">
      {products.map((product) => (
        <div
          key={product.id}
          className="md:w-[calc(50%-15px)]"
        >
          <ProductCard productId={product.id} product={product} />
        </div>
      ))}
    </div>
  );
}
