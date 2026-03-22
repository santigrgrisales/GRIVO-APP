'use client';

import { Product } from '@/lib/types';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  categories: string[];
  currencySymbol: string;
}

export function ProductGrid({ products, categories, currencySymbol }: ProductGridProps) {
  // Agrupar productos por categoría
  const grouped = categories.map((cat) => ({
    category: cat,
    items: products.filter((p) => p.category === cat),
  })).filter((g) => g.items.length > 0);

  return (
    <div className="px-4 pb-36 space-y-10">
      {grouped.map((group) => (
        <section key={group.category}>
          <h2 className="text-xl font-bold text-white mb-4 px-1">
            {group.category}
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {group.items.map((product, i) => (
              <ProductCard
                key={product.id}
                product={product}
                currencySymbol={currencySymbol}
                index={i}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
