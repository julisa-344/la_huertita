# La Huertita — Sazonadores orgánicos

Ecommerce sin pasarela de pago: el cliente arma su pedido en el carrito y lo cierra por WhatsApp.

## Stack

- **Astro** (islas de React solo donde hay interactividad: carrito)
- **Tailwind CSS**
- **nanostores** para el estado del carrito (persistido en `localStorage`)
- Catálogo local tipado en `src/data/products.ts` (migrable a un CMS headless como Sanity sin tocar el resto del código)

## Estructura del proyecto

```text
/
├── src
│   ├── components
│   │   ├── cart/       # Carrito (islas React): CartWidget, AddToCartButton
│   │   ├── layout/     # Header, Footer
│   │   └── product/    # ProductCard
│   ├── data/           # Catálogo de productos (products.ts)
│   ├── layouts/         # Layout.astro (shell HTML + SEO)
│   ├── lib/             # cart.ts (store), whatsapp.ts (link builder)
│   ├── pages/
│   │   ├── index.astro
│   │   └── producto/[slug].astro
│   └── types/           # Interfaces de dominio (Product, CartItem)
└── package.json
```

## Variables de entorno

Copiar `.env.example` a `.env` y configurar el número de WhatsApp del negocio:

```
PUBLIC_WHATSAPP_NUMBER=51999999999
```

## Comandos

| Comando           | Acción                             |
| :---------------- | :--------------------------------- |
| `npm install`     | Instala dependencias               |
| `npm run dev`     | Servidor local en `localhost:4321` |
| `npm run build`   | Build de producción a `./dist/`    |
| `npm run preview` | Previsualiza el build localmente   |
| `npm run lint`    | Corre ESLint                       |
| `npm run format`  | Formatea el proyecto con Prettier  |

## Próximos pasos

- Migrar `src/data/products.ts` a Sanity.io cuando el catálogo crezca o alguien no técnico deba mantenerlo.
- Reemplazar las imágenes placeholder en `public/images/`.
- Configurar deploy en Vercel/Netlify y agregar Analytics/Meta Pixel.
