'use client';

import { PRODUCTS } from '@/constants/products';
import { ProductId } from '@/types/product';
import { ProductCard } from './ProductCard';

export function ProductList() {
  return (
    <div className="flex flex-wrap justify-center gap-[50px] w-full max-w-[1000px] py-5 md:gap-[15px] md:p-2.5 md:items-start">
      {Object.entries(PRODUCTS).map(([id, product]) => (
        <div
          key={id}
          className="md:w-[calc(50%-15px)]"
        >
          <ProductCard productId={id as ProductId} product={product} />
        </div>
      ))}
    </div>
  );
}
