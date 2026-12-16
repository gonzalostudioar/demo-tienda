# Cordón — demo de sitio web (Tienda online de zapatillas urbanas)

> **Proyecto conceptual de portfolio.** El negocio es ficticio; no es un cliente real.

Tienda D2C con catálogo filtrable, fichas con talles y stock, carrito persistente y pedidos que llegan armados por WhatsApp.

**Demo en vivo:** https://gonzalo-studio-tienda.pages.dev

| Escritorio | Celular |
|---|---|
| ![Escritorio](docs/desktop-hero.png) | <img src="docs/mobile-hero.png" width="260" alt="Celular"> |

## Qué muestra
- E-commerce
- Catálogo con filtros
- Carrito
- Pedidos por WhatsApp
- Astro

## Stack
- [Astro](https://astro.build) (sitio estático y liviano) · CSS propio · JavaScript
- SEO técnico: metadatos, Open Graph, datos estructurados schema.org, sitemap
- Accesibilidad: HTML semántico, foco visible, contraste AA, `prefers-reduced-motion`
- Imágenes: fotos de Unsplash autoalojadas en WebP, con `srcset` responsivo (autores en `CREDITOS.md`)

## Licencia
Código publicado como muestra de trabajo, todos los derechos reservados (ver `LICENSE`). Fotos: Licencia de Unsplash (ver `CREDITOS.md`).

## Ejecutar
Las fotos no están en el repositorio: se descargan después del primer build.

```bash
npm install
npm run build
npm run img:sync   # descarga las fotos a public/img
npm run dev
```

---
Diseño y creación: Gonzalo · [gonzalo-studio.pages.dev](https://gonzalo-studio.pages.dev)
