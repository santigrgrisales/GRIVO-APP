'use client';

import { Business } from '@/lib/types';
import { ProductImage } from './ProductImage';

interface BusinessHeaderProps {
  business: Business;
}

export function BusinessHeader({ business }: BusinessHeaderProps) {
  return (
    <div className="sticky top-0 z-40 flex items-center gap-3 px-4 py-3 bg-black/80 backdrop-blur-md border-b border-white/5">
      {business.logo && (
        <div className="relative w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
          <ProductImage
            src={business.logo}
            alt={business.name}
            fill
            sizes="32px"
            className="object-cover"
          />
        </div>
      )}
      <div className="flex-1 min-w-0">
        <h1 className="text-sm font-bold text-white truncate">{business.name}</h1>
        <p className="text-[11px] text-neutral-500 truncate">{business.description}</p>
      </div>
    </div>
  );
}
