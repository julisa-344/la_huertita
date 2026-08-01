import { useStore } from '@nanostores/react';
import { useState } from 'react';
import {
  $cart,
  $cartCount,
  $cartTotal,
  removeFromCart,
  updateQuantity,
} from '../../lib/cart';
import { buildWhatsAppOrderLink } from '../../lib/whatsapp';

export default function CartWidget() {
  const items = useStore($cart);
  const count = useStore($cartCount);
  const total = useStore($cartTotal);
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="relative rounded-md p-2 hover:bg-stone-100"
        aria-label="Carrito de compras"
      >
        🛒
        {count > 0 && (
          <span className="absolute -top-1 -right-1 rounded-full bg-green-800 px-1.5 text-xs text-white">
            {count}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 z-10 mt-2 w-80 rounded-lg border border-stone-200 bg-white p-4 shadow-lg">
          {items.length === 0 ? (
            <p className="text-sm text-stone-500">Tu carrito está vacío.</p>
          ) : (
            <>
              <ul className="flex flex-col gap-3">
                {items.map((item) => (
                  <li
                    key={item.slug}
                    className="flex items-center justify-between gap-2 text-sm"
                  >
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-stone-500">
                        S/ {item.price.toFixed(2)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min={1}
                        value={item.quantity}
                        onChange={(e) =>
                          updateQuantity(item.slug, Number(e.target.value))
                        }
                        className="w-14 rounded border border-stone-300 px-1 py-0.5"
                      />
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.slug)}
                        className="text-stone-400 hover:text-red-600"
                        aria-label={`Quitar ${item.name}`}
                      >
                        ✕
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-center justify-between border-t border-stone-200 pt-3 text-sm font-medium">
                <span>Total</span>
                <span>S/ {total.toFixed(2)}</span>
              </div>
              <a
                href={buildWhatsAppOrderLink(items)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 block rounded-md bg-green-800 px-3 py-2 text-center text-sm font-medium text-white hover:bg-green-900"
              >
                Pedir por WhatsApp
              </a>
            </>
          )}
        </div>
      )}
    </div>
  );
}
