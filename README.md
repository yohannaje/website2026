# website2026

Portfolio de ilustración de YHNN. HTML + CSS, sin framework ni build.

```
site/
  index.html          Work — collage de tus ilustraciones (las mismas de antes)
  diary.html          Visual diary — fotos de proceso (B&W)
  bio.html            About ES/EN + foto
  shop.html           Link a la tienda Shopify + dónde encontrar la obra
  privacy-policy/     Requerida por la app de la API de Pinterest
  style.css           Todo el estilo (misma estética que la tienda)
  protect.js          Bloquea clic derecho / arrastrar imágenes
  img/                Fotos de proceso
```

## Agregar o reordenar ilustraciones

Editá `site/index.html`: cada `<figure class="piece">` es una pieza, en el orden en que aparecen. `--c` es la columna donde empieza (1–12), `--s` cuántas columnas ocupa y `--m` cuánto baja.

## Ver en local

```bash
npx serve site
```

## Deploy

Cloudflare Pages, desde `main`. El build (`npm run build`) solo copia `site/` a `dist/`.

## Historia

La versión bento (reloj, mapa, música, cosmos, etc.) está en el historial de git (commit `5334c1d`, 7 jul 2026).
El simulador riso que vivía en `/riso.html` ahora es su propio repo.
