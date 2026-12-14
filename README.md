# fanseeds.com

Sitio de FAN Seeds Argentina: planificador interactivo de la línea de semillas.
Página estática: `index.html` + `img/` + `media/`. Se publica con GitHub Pages desde `main`.

## Prueba y definitivo

- `prueba/` es la versión de prueba (no la indexa Google y muestra el cartel «Versión de prueba»).
  Los cambios se hacen primero ahí y se revisan en `/prueba/`.
- Cuando se aprueban, se copian `prueba/index.html`, `prueba/img` y `prueba/media` a la raíz,
  sacando la línea `robots noindex`, el «PRUEBA ·» del título y el cartel.
