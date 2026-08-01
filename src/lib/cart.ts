import { persistentAtom } from '@nanostores/persistent';
import { computed } from 'nanostores';
import type { CartItem } from '../types/product';

export const $cart = persistentAtom<CartItem[]>('la-huertita:cart', [], {
  encode: JSON.stringify,
  decode: JSON.parse,
});

export const $cartCount = computed($cart, (items) =>
  items.reduce((total, item) => total + item.quantity, 0),
);

export const $cartTotal = computed($cart, (items) =>
  items.reduce((total, item) => total + item.quantity * item.price, 0),
);

export function addToCart(item: Omit<CartItem, 'quantity'>, quantity = 1) {
  const items = $cart.get();
  const existing = items.find((i) => i.slug === item.slug);

  if (existing) {
    $cart.set(
      items.map((i) =>
        i.slug === item.slug ? { ...i, quantity: i.quantity + quantity } : i,
      ),
    );
  } else {
    $cart.set([...items, { ...item, quantity }]);
  }
}

export function removeFromCart(slug: string) {
  $cart.set($cart.get().filter((item) => item.slug !== slug));
}

export function updateQuantity(slug: string, quantity: number) {
  if (quantity <= 0) {
    removeFromCart(slug);
    return;
  }
  $cart.set(
    $cart
      .get()
      .map((item) => (item.slug === slug ? { ...item, quantity } : item)),
  );
}

export function clearCart() {
  $cart.set([]);
}
