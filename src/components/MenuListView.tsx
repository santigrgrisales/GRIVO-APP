'use client';

import { motion } from 'framer-motion';
import { Product } from '@/lib/types';
import { formatPrice } from '@/lib/utils';

interface MenuListViewProps {
  products: Product[];
  categories: string[];
  currencySymbol: string;
}

export function MenuListView({ products, categories, currencySymbol }: MenuListViewProps) {
  const grouped = categories.map((cat) => ({
    category: cat,
    items: products.filter((p) => p.category === cat),
  })).filter((g) => g.items.length > 0);

  return (
    <div className="px-4 pb-36 space-y-8">
      {grouped.map((group, gi) => (
        <motion.section
          key={group.category}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: gi * 0.1 }}
        >
          <h2 className="text-lg font-bold text-white uppercase tracking-wider border-b border-neutral-800 pb-2 mb-3">
            {group.category}
          </h2>
          <ul className="space-y-1">
            {group.items.map((product) => (
              <li
                key={product.id}
                className="flex items-baseline justify-between py-2.5 border-b border-neutral-800/50"
              >
                <div className="flex-1 min-w-0 pr-4">
                  <div className="flex items-center gap-2">
                    <span className="text-base font-medium text-white">
                      {product.name}
                    </span>
                    {product.tags?.map((tag) => (
                      <span
                        key={tag}
                        className="px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider rounded bg-white/10 text-white/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="mt-0.5 text-xs text-neutral-500 line-clamp-1">
                    {product.description}
                  </p>
                </div>
                <span className="text-base font-bold text-white whitespace-nowrap">
                  {formatPrice(product.price, currencySymbol)}
                </span>
              </li>
            ))}
          </ul>
        </motion.section>
      ))}
    </div>
  );
}
