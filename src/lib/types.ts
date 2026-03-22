// ─── Modelo de datos core de GRIVO ───

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  featured?: boolean;
  tags?: string[];
}

export interface ContactInfo {
  whatsapp?: string;       // Número con código de país (ej: 521XXXXXXXXXX)
  phone?: string;          // Número para llamadas
  instagram?: string;      // Username sin @
  facebook?: string;       // URL o username
  messenger?: string;      // URL de messenger
  tiktok?: string;         // Username sin @
  website?: string;        // URL completa
}

export interface BusinessTheme {
  primaryColor: string;
  accentColor: string;
  backgroundColor: string;
  textColor: string;
  style: 'modern' | 'classic' | 'bold' | 'minimal';
}

export interface Business {
  id: string;
  slug: string;
  name: string;
  description: string;
  logo?: string;
  coverImage?: string;
  contact: ContactInfo;
  theme: BusinessTheme;
  categories: string[];
  products: Product[];
  whatsappMessage?: string;  // Mensaje predefinido para WhatsApp
  currency: string;          // Ej: "MXN", "USD"
  currencySymbol: string;    // Ej: "$"
}

export type ViewMode = 'catalog' | 'list';
