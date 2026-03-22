'use client';

import Image, { ImageProps } from 'next/image';
import { useState } from 'react';

interface ProductImageProps extends Omit<ImageProps, 'onError'> {
  fallbackColor?: string;
}

/**
 * Wrapper de Image con placeholder de color sólido si la imagen no carga.
 * Esto es importante para el demo donde no tenemos imágenes reales aún.
 */
export function ProductImage({ fallbackColor, alt, ...props }: ProductImageProps) {
  const [error, setError] = useState(false);

  if (error) {
    // Placeholder con gradiente cuando no hay imagen
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-neutral-800 to-neutral-900 ${props.className || ''}`}
        style={props.fill ? { position: 'absolute', inset: 0 } : { width: props.width, height: props.height }}
      >
        <span className="text-2xl font-bold text-neutral-600">
          {alt?.charAt(0)?.toUpperCase() || '?'}
        </span>
      </div>
    );
  }

  return (
    <Image
      {...props}
      alt={alt}
      onError={() => setError(true)}
    />
  );
}
