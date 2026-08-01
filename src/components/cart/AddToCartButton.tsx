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
      className="rounded-md bg-green-800 px-3 py-1.5 text-sm font-medium text-white hover:bg-green-900 disabled:cursor-not-allowed disabled:bg-stone-300"
    >
      {product.inStock ? 'Agregar' : 'Agotado'}
    </button>
  );
}
