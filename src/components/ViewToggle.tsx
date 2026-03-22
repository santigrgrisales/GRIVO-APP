'use client';

import { motion } from 'framer-motion';
import { LayoutGrid, List } from 'lucide-react';
import { ViewMode } from '@/lib/types';

interface ViewToggleProps {
  mode: ViewMode;
  onChange: (mode: ViewMode) => void;
}

export function ViewToggle({ mode, onChange }: ViewToggleProps) {
  return (
    <div className="flex items-center bg-neutral-800/80 backdrop-blur-sm rounded-full p-1 gap-0.5">
      <button
        onClick={() => onChange('catalog')}
        className="relative flex items-center justify-center w-9 h-9 rounded-full"
        aria-label="Vista catálogo"
      >
        {mode === 'catalog' && (
          <motion.div
            layoutId="viewToggle"
            className="absolute inset-0 bg-white/15 rounded-full"
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          />
        )}
        <LayoutGrid
          size={18}
          className={mode === 'catalog' ? 'text-white relative z-10' : 'text-neutral-500 relative z-10'}
        />
      </button>
      <button
        onClick={() => onChange('list')}
        className="relative flex items-center justify-center w-9 h-9 rounded-full"
        aria-label="Vista lista"
      >
        {mode === 'list' && (
          <motion.div
            layoutId="viewToggle"
            className="absolute inset-0 bg-white/15 rounded-full"
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          />
        )}
        <List
          size={18}
          className={mode === 'list' ? 'text-white relative z-10' : 'text-neutral-500 relative z-10'}
        />
      </button>
    </div>
  );
}
