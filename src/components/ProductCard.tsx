'use client';

import { motion } from 'framer-motion';
import { Product } from '@/lib/types';
import { formatPrice } from '@/lib/utils';
import { ProductImage } from './ProductImage';

interface ProductCardProps {
  product: Product;
  currencySymbol: string;
  index: number;
}

export function ProductCard({ product, currencySymbol, index }: ProductCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group relative w-full overflow-hidden rounded-2xl bg-neutral-900"
    >
      {/* Imagen del producto */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <ProductImage
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

        {/* Tags */}
        {product.tags && product.tags.length > 0 && (
          <div className="absolute top-3 left-3 flex gap-1.5">
            {product.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider rounded-full bg-white/20 text-white backdrop-blur-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Precio sobre la imagen */}
        <div className="absolute bottom-3 right-3">
          <span className="px-3 py-1.5 text-lg font-bold text-white bg-black/50 backdrop-blur-sm rounded-xl">
            {formatPrice(product.price, currencySymbol)}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="text-lg font-bold text-white leading-tight">
          {product.name}
        </h3>
        <p className="mt-1.5 text-sm text-neutral-400 leading-relaxed line-clamp-2">
          {product.description}
        </p>
      </div>
    </motion.article>
  );
}
