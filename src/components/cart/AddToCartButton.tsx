import { addToCart } from '../../lib/cart';
import type { Product } from '../../types/product';

interface Props {
  product: Product;
}

export default function AddToCartButton({ product }: Props) {
  return (
    <button
      type="button"
      onClick={() =>
        addToCart({
          slug: product.slug,
          name: product.name,
          price: product.price,
        })
      }
      disabled={!product.inStock}
      className="rounded-full bg-terracotta px-4 py-1.5 text-sm font-medium text-cream transition hover:bg-terracotta-dark disabled:cursor-not-allowed disabled:bg-ink/20"
    >
      {product.inStock ? 'Agregar' : 'Agotado'}
    </button>
  );
}
