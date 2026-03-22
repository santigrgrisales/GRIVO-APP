import { Business } from './types';

// ─── Datos demo: restaurante ficticio "La Brasería" ───

export const demoBusiness: Business = {
  id: 'la-braseria',
  slug: 'la-braseria',
  name: 'La Brasería',
  description: 'Hamburguesas artesanales y más',
  logo: '/demo/logo.png',
  coverImage: '/demo/cover.jpg',
  currency: 'MXN',
  currencySymbol: '$',
  whatsappMessage: 'Hola! Me gustaría hacer un pedido 🍔',
  contact: {
    whatsapp: '521XXXXXXXXXX',
    phone: '+52 1 XXX XXX XXXX',
    instagram: 'labraseria',
    facebook: 'labraseria',
  },
  theme: {
    primaryColor: '#FF6B35',
    accentColor: '#F7C948',
    backgroundColor: '#0A0A0A',
    textColor: '#FFFFFF',
    style: 'bold',
  },
  categories: ['Hamburguesas', 'Complementos', 'Bebidas', 'Postres'],
  products: [
    {
      id: 'p1',
      name: 'La Clásica',
      description: 'Carne angus 200g, queso cheddar, lechuga, tomate, cebolla caramelizada y salsa especial',
      price: 149,
      image: '/demo/products/clasica.jpg',
      category: 'Hamburguesas',
      featured: true,
      tags: ['Popular', 'Best Seller'],
    },
    {
      id: 'p2',
      name: 'BBQ Smokehouse',
      description: 'Carne angus 200g, bacon ahumado, aros de cebolla, queso gouda y salsa BBQ casera',
      price: 179,
      image: '/demo/products/bbq.jpg',
      category: 'Hamburguesas',
      tags: ['Nuevo'],
    },
    {
      id: 'p3',
      name: 'Doble Smash',
      description: 'Doble smash patty, doble queso americano, pepinillos, mostaza y ketchup',
      price: 189,
      image: '/demo/products/smash.jpg',
      category: 'Hamburguesas',
      tags: ['Popular'],
    },
    {
      id: 'p4',
      name: 'Veggie Deluxe',
      description: 'Hamburguesa de portobello, aguacate, queso panela, chipotle y arúgula',
      price: 159,
      image: '/demo/products/veggie.jpg',
      category: 'Hamburguesas',
    },
    {
      id: 'p5',
      name: 'Papas Bravas',
      description: 'Papas gruesas con salsa brava y alioli de la casa',
      price: 79,
      image: '/demo/products/papas.jpg',
      category: 'Complementos',
    },
    {
      id: 'p6',
      name: 'Aros de Cebolla',
      description: 'Crujientes aros de cebolla con dip de chipotle',
      price: 69,
      image: '/demo/products/aros.jpg',
      category: 'Complementos',
    },
    {
      id: 'p7',
      name: 'Limonada de la Casa',
      description: 'Limonada natural con hierbabuena y un toque de jengibre',
      price: 49,
      image: '/demo/products/limonada.jpg',
      category: 'Bebidas',
    },
    {
      id: 'p8',
      name: 'Malteada Oreo',
      description: 'Malteada cremosa de vainilla con galleta Oreo',
      price: 79,
      image: '/demo/products/malteada.jpg',
      category: 'Bebidas',
      tags: ['Popular'],
    },
    {
      id: 'p9',
      name: 'Brownie con Helado',
      description: 'Brownie tibio de chocolate con helado de vainilla y salsa de caramelo',
      price: 89,
      image: '/demo/products/brownie.jpg',
      category: 'Postres',
    },
  ],
};

// Función para buscar negocio por slug (simula base de datos)
export function getBusinessBySlug(slug: string): Business | null {
  if (slug === demoBusiness.slug) {
    return demoBusiness;
  }
  return null;
}
