export interface Product {
  slug: string;
  name: string;
  description: string;
  price: number;
  currency: 'PEN';
  image: string;
  category: string;
  inStock: boolean;
}

export interface CartItem {
  slug: string;
  name: string;
  price: number;
  quantity: number;
}
