'use client';

import { motion } from 'framer-motion';
import { Product } from '@/lib/types';
import { formatPrice } from '@/lib/utils';
import { ProductImage } from './ProductImage';

interface ProductHeroProps {
  product: Product;
  currencySymbol: string;
  onNext: () => void;
}

export function ProductHero({ product, currencySymbol, onNext }: ProductHeroProps) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="relative w-full h-[100dvh] flex flex-col overflow-hidden"
    >
      {/* Imagen de fondo a pantalla completa */}
      <div className="absolute inset-0">
        <ProductImage
          src={product.image}
          alt={product.name}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* Gradiente oscuro sobre la imagen */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />
      </div>

      {/* Tags */}
      {product.tags && product.tags.length > 0 && (
        <div className="relative z-10 flex gap-2 pt-16 px-6">
          {product.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-full bg-white/20 text-white backdrop-blur-sm"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Contenido sobre la imagen */}
      <div className="relative z-10 mt-auto px-6 pb-32">
        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-4xl font-extrabold text-white leading-tight"
        >
          {product.name}
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.5 }}
          className="mt-3 text-base text-white/80 leading-relaxed line-clamp-2"
        >
          {product.description}
        </motion.p>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-4 flex items-center justify-between"
        >
          <span className="text-3xl font-bold text-white">
            {formatPrice(product.price, currencySymbol)}
          </span>
        </motion.div>
      </div>

      {/* Indicador de scroll */}
      <motion.button
        onClick={onNext}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 1 },
          y: { delay: 1, duration: 1.5, repeat: Infinity },
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-white/60"
        aria-label="Ver más productos"
      >
        <span className="text-xs tracking-widest uppercase">Desliza</span>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </motion.button>
    </motion.section>
  );
}
