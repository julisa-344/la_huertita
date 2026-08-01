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
        className="relative rounded-full p-2 text-ink hover:bg-olive/10"
        aria-label="Carrito de compras"
      >
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 4h2l2.4 12.2a2 2 0 0 0 2 1.6h7.2a2 2 0 0 0 2-1.6L20 8H6" />
          <circle cx="10" cy="20" r="1.4" />
          <circle cx="17" cy="20" r="1.4" />
        </svg>
        {count > 0 && (
          <span className="absolute -top-1 -right-1 rounded-full bg-terracotta px-1.5 text-xs text-cream">
            {count}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 z-10 mt-2 w-80 rounded-2xl border border-olive/10 bg-cream p-4 shadow-lg">
          {items.length === 0 ? (
            <p className="text-sm text-ink/60">Tu carrito está vacío.</p>
          ) : (
            <>
              <ul className="flex flex-col gap-3">
                {items.map((item) => (
                  <li
                    key={item.slug}
                    className="flex items-center justify-between gap-2 text-sm"
                  >
                    <div>
                      <p className="font-medium text-ink">{item.name}</p>
                      <p className="text-ink/60">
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
                        className="w-14 rounded border border-olive/20 bg-white px-1 py-0.5 text-ink"
                      />
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.slug)}
                        className="text-ink/40 hover:text-terracotta-dark"
                        aria-label={`Quitar ${item.name}`}
                      >
                        ✕
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-center justify-between border-t border-olive/10 pt-3 text-sm font-medium text-ink">
                <span>Total</span>
                <span>S/ {total.toFixed(2)}</span>
              </div>
              <a
                href={buildWhatsAppOrderLink(items)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 block rounded-full bg-terracotta px-3 py-2 text-center text-sm font-medium text-cream transition hover:bg-terracotta-dark"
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
