import type { Product } from '../types/product';

/**
 * Catálogo de productos. Placeholder local mientras el catálogo es pequeño.
 * Cuando se migre a Sanity, esta función pasa a hacer un fetch al CMS
 * manteniendo la misma forma de `Product[]` para no tocar el resto del código.
 */
export const products: Product[] = [
  {
    slug: 'sazonador-ajo-organico',
    name: 'Sazonador de Ajo Orgánico',
    description: 'Ajo deshidratado y molido, cultivo orgánico certificado.',
    price: 15,
    currency: 'PEN',
    image: '/images/sazonador-ajo.jpg',
    category: 'sazonadores',
    inStock: true,
  },
  {
    slug: 'combo-parrillero',
    name: 'Combo Parrillero',
    description: 'Set de 3 sazonadores ideales para carnes a la parrilla.',
    price: 40,
    currency: 'PEN',
    image: '/images/combo-parrillero.jpg',
    category: 'combos',
    inStock: true,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((product) => product.category === category);
}
