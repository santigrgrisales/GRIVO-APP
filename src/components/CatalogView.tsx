'use client';

import { useState, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Business, ViewMode } from '@/lib/types';
import { ProductHero } from './ProductHero';
import { ProductGrid } from './ProductGrid';
import { MenuListView } from './MenuListView';
import { ContactBar } from './ContactBar';
import { BusinessHeader } from './BusinessHeader';
import { ViewToggle } from './ViewToggle';

interface CatalogViewProps {
  business: Business;
}

export function CatalogView({ business }: CatalogViewProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('catalog');
  const catalogRef = useRef<HTMLDivElement>(null);

  // Producto destacado = primer producto con featured:true, o el primero
  const featuredProduct =
    business.products.find((p) => p.featured) || business.products[0];

  // Productos sin el destacado (para el grid)
  const otherProducts = business.products.filter((p) => p.id !== featuredProduct.id);

  const scrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className="min-h-[100dvh]"
      style={{ backgroundColor: business.theme.backgroundColor }}
    >
      {/* Hero: Producto destacado a pantalla completa */}
      <ProductHero
        product={featuredProduct}
        currencySymbol={business.currencySymbol}
        onNext={scrollToCatalog}
      />

      {/* Header sticky + toggle de vista */}
      <div ref={catalogRef}>
        <BusinessHeader business={business} />

        {/* Barra de categorías + toggle */}
        <div className="sticky top-[53px] z-30 flex items-center justify-between px-4 py-3 bg-black/80 backdrop-blur-md border-b border-white/5">
          <div className="flex-1 overflow-x-auto scrollbar-hide">
            <div className="flex gap-2">
              {business.categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    const el = document.getElementById(`cat-${cat}`);
                    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="whitespace-nowrap px-3 py-1.5 text-xs font-medium rounded-full bg-white/10 text-white/70 hover:bg-white/20 transition-colors"
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="ml-3 flex-shrink-0">
            <ViewToggle mode={viewMode} onChange={setViewMode} />
          </div>
        </div>

        {/* Contenido del catálogo */}
        <div className="pt-4">
          <AnimatePresence mode="wait">
            {viewMode === 'catalog' ? (
              <motion.div
                key="catalog"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.25 }}
              >
                <ProductGrid
                  products={business.products}
                  categories={business.categories}
                  currencySymbol={business.currencySymbol}
                />
              </motion.div>
            ) : (
              <motion.div
                key="list"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.25 }}
              >
                <MenuListView
                  products={business.products}
                  categories={business.categories}
                  currencySymbol={business.currencySymbol}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Barra de contacto flotante */}
      <ContactBar
        contact={business.contact}
        whatsappMessage={business.whatsappMessage}
        primaryColor={business.theme.primaryColor}
      />
    </div>
  );
}
