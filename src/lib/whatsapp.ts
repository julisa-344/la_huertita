import type { CartItem } from '../types/product';

// Número de WhatsApp del negocio en formato internacional sin '+' ni espacios (ej. 51987654321).
const WHATSAPP_NUMBER = import.meta.env.PUBLIC_WHATSAPP_NUMBER ?? '';

export function buildWhatsAppOrderLink(items: CartItem[]): string {
  const lines = items.map(
    (item) =>
      `- ${item.quantity}x ${item.name} (S/ ${(item.price * item.quantity).toFixed(2)})`,
  );
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const message = [
    'Hola! Quisiera hacer este pedido:',
    '',
    ...lines,
    '',
    `Total: S/ ${total.toFixed(2)}`,
  ].join('\n');

  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
}
