# Pase de /prueba/ al sitio definitivo

Se hace **solo cuando Abel diga «pasalo al definitivo»**. Hasta entonces todo vive en `prueba/` y la raíz no se toca.
La lista completa, con sus verificaciones, está en `informes/web-lanzamiento-auditoria.md` («Checklist del pase al definitivo»). Este archivo dice qué se copia y qué se cambia.

## 1. Qué se copia a la raíz

| Desde `prueba/` | A la raíz | Nota |
|---|---|---|
| `index.html` | `index.html` | Con los cambios del punto 3 |
| `img/` | `img/` | |
| `media/` | `media/` | Incluye `media/compartir.jpg`, la imagen para compartir de 1200×630 |
| `mezclas.js` | `mezclas.js` | |
| `guia-reglas.js` | `guia-reglas.js` | |
| `precios-productor.js` | `precios-productor.js` | Antes, comparar con la lista vigente y actualizar `leida` |
| `fichas/` | `fichas/` | Páginas imprimibles y `pdf/`. Las arma la sesión de fichas técnicas |
| `favicon.ico` | `favicon.ico` | |
| `apple-touch-icon.png` | `apple-touch-icon.png` | |
| `404.html` | `404.html` | Con los cambios del punto 3 |
| `lanzamiento/robots.txt` | `robots.txt` | Reemplaza el actual |
| `lanzamiento/sitemap.xml` | `sitemap.xml` | |

**No se copian:**
- `guia-revision.html`, que es una página interna.
- La carpeta `lanzamiento/`, salvo los dos archivos de la tabla.
- Los videos `hero2.mp4` y `hero2-movil.mp4`, que ya se borraron de `prueba/`.

`CNAME` y `.nojekyll` siguen en la raíz y no se tocan. **No se tocan los DNS.**

## 2. Antes de copiar

- Abel aprobó por escrito la versión de `/prueba/`. Anotar el commit: ______.
- `git status` está limpio y la rama es `main`.
- Hay una etiqueta de respaldo sobre la raíz actual, por ejemplo `git tag antes-lanzamiento-2027`.

## 3. Cambios en los archivos copiados a la raíz

En `index.html`:
1. Sacar `<meta name="robots" content="noindex, nofollow">`.
2. Sacar «PRUEBA · » del `<title>` y de los **dos** títulos que pone el script según la vista. Hay que buscar «PRUEBA ·» en `ponerVista`.
3. Sacar el cartel flotante «Versión de prueba · no es la web publicada», que está al final del `<body>`.
4. Metadatos:
   - `og:url` pasa a `https://www.fanseeds.com/`.
   - `og:image` pasa a `https://www.fanseeds.com/media/compartir.jpg`.
   - Agregar `<link rel="canonical" href="https://www.fanseeds.com/">`.
5. Subir el `?v=` de los tres `.js` para que nadie vea una versión guardada.

En `404.html`:
- Sacar `<meta name="robots" content="noindex, nofollow">`.
- Sacar «PRUEBA · » del `<title>`.
- Las rutas ya son absolutas (`/img/…`, `/`, `/#contacto`) y funcionan desde cualquier dirección.

En `fichas/`: sacar `noindex`, «PRUEBA ·» y el cartel de cada página, si los tienen.

**Verificación:** `grep -n -i "noindex\|PRUEBA ·\|Versión de prueba\|/prueba/" index.html 404.html` en la raíz no devuelve nada.

## 4. Subir y comprobar

- Hacer un commit «Lanzamiento: …» y push a `main`. En ese mismo commit no se toca `prueba/`, que sigue con su `noindex`.
- Esperar 1–3 minutos y probar en una ventana privada:
  - La home nueva carga.
  - `/prueba/` sigue con su cartel.
  - `/robots.txt` y `/sitemap.xml` responden.
  - Una dirección inexistente muestra la 404 de la marca.
  - Al compartir la home por WhatsApp se ve la foto y el título.
  - Los precios en vivo muestran la fecha de hoy.
  - Las fichas abren y sus PDF descargan.

## 5. Si algo sale mal

Volver a la etiqueta de respaldo. `/prueba/` no se toca, así que sigue disponible para arreglar y repetir.
