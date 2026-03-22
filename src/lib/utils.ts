import { Product } from './types';

/**
 * Agrupa productos por categoría manteniendo el orden original de categorías.
 */
export function groupByCategory(
  products: Product[],
  categoryOrder: string[]
): Map<string, Product[]> {
  const map = new Map<string, Product[]>();

  for (const cat of categoryOrder) {
    map.set(cat, []);
  }

  for (const product of products) {
    const list = map.get(product.category);
    if (list) {
      list.push(product);
    }
  }

  return map;
}

/**
 * Formatea precio con símbolo y separador de miles.
 */
export function formatPrice(price: number, symbol: string = '$'): string {
  return `${symbol}${price.toLocaleString('es-MX')}`;
}

/**
 * Genera la URL de WhatsApp con mensaje predefinido.
 */
export function getWhatsAppUrl(phone: string, message?: string): string {
  const base = `https://wa.me/${phone.replace(/\D/g, '')}`;
  if (message) {
    return `${base}?text=${encodeURIComponent(message)}`;
  }
  return base;
}

/**
 * Genera la URL de llamada telefónica.
 */
export function getPhoneUrl(phone: string): string {
  return `tel:${phone.replace(/\s/g, '')}`;
}

/**
 * Genera URL de Instagram.
 */
export function getInstagramUrl(username: string): string {
  return `https://instagram.com/${username}`;
}

/**
 * Genera URL de Facebook.
 */
export function getFacebookUrl(usernameOrUrl: string): string {
  if (usernameOrUrl.startsWith('http')) return usernameOrUrl;
  return `https://facebook.com/${usernameOrUrl}`;
}
