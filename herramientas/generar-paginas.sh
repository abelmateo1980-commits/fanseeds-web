#!/usr/bin/env bash
# Genera páginas estáticas para Google desde los datos que ya están en la web:
#   - producto: la ficha técnica (fichas/<id>.html)
#   - zona: las tarjetas de «Qué sembrar en tu zona» (zona-rec.js), renderizadas con Edge sin ventana
# Escribe <destino>/<id>/index.html, <destino>/zona/<slug>/index.html, <destino>/sitemap.xml
# y actualiza en <destino>/index.html los bloques entre marcas (enlaces y JSON-LD de la empresa).
#
# Uso:  bash herramientas/generar-paginas.sh prueba      (por ahora, solo prueba)
# No escribe nada a mano: si cambia una ficha o zona-rec.js, se vuelve a correr.
set -euo pipefail

DESTINO="${1:-prueba}"
RAIZ="$(cd "$(dirname "$0")/.." && pwd)"
cd "$RAIZ"
if [ "$DESTINO" = "prueba" ]; then
  DIR="prueba"; BASE="https://www.fanseeds.com/prueba/"; ROBOTS='<meta name="robots" content="noindex, nofollow">'
else
  echo "Por ahora el generador solo escribe en prueba." >&2; exit 1
fi

PRODUCTOS=(alfalfa-victoria festuca)
ZONAS=("cuenca-del-salado|Chascomús")
EDGE="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
WA="5492352525552"
HOY="$(date +%F)"

# ---------- utilidades ----------
url_enc(){ perl -e '$s=shift;$s=~s/([^A-Za-z0-9\-_.~])/sprintf("%%%02X",ord($1))/ge;print $s' "$1"; }
json_esc(){ perl -e '$s=shift;$s=~s/\\/\\\\/g;$s=~s/"/\\"/g;print $s' "$1"; }
txt(){ sed -e 's/<[^>]*>//g' -e 's/^[[:space:]]*//' -e 's/[[:space:]]*$//'; }

ORG_LD=$(cat <<EOF
<script type="application/ld+json">{"@context":"https://schema.org","@type":"LocalBusiness","@id":"https://www.fanseeds.com/#empresa","name":"FAN Seeds","url":"https://www.fanseeds.com/","logo":"https://www.fanseeds.com/img/isotipo.png","description":"Semillas forrajeras, verdeos, sorgos, maíz y cultivos de servicio, con asesoramiento a campo. Base en Chacabuco.","address":{"@type":"PostalAddress","addressLocality":"Chacabuco","addressRegion":"Buenos Aires","addressCountry":"AR"},"telephone":"+54 9 2352 52-5552","email":"info@fanseeds.com","areaServed":"Región pampeana","contactPoint":{"@type":"ContactPoint","contactType":"ventas","telephone":"+54 9 2352 52-5552","url":"https://wa.me/${WA}"}}</script>
EOF
)

cabeza(){ # $1 título  $2 descripción  $3 url canónica  $4 profundidad (../ o ../../)  $5 json-ld extra
cat <<EOF
<!DOCTYPE html>
<html lang="es-AR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${ROBOTS}
<title>$1</title>
<meta name="description" content="$2">
<link rel="canonical" href="$3">
<meta property="og:type" content="website">
<meta property="og:title" content="$1">
<meta property="og:description" content="$2">
<meta property="og:url" content="$3">
<link rel="icon" type="image/png" href="$4img/isotipo.png">
<link rel="preload" href="$4fuentes/atkinson-next-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="$4fuentes/sora-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="$4paginas.css">
${ORG_LD}
$5
</head>
<body>
<header class="pg-barra"><a class="pg-logo" href="$4"><img src="$4fichas/logo-blanco.png" alt="FAN Seeds" width="139" height="38"></a><a class="pg-volver" href="$4">Ir a la web de FAN Seeds</a></header>
<main class="pg">
EOF
}
boton_wa(){ # $1 texto del mensaje
  echo "<a class=\"pg-wa\" href=\"https://wa.me/${WA}?text=$(url_enc "$1")\" target=\"_blank\" rel=\"noopener\">Escribinos por WhatsApp</a>"
}
pie(){ cat <<EOF
</main>
<footer class="pg-pie"><b>FAN Seeds</b> · Base en Chacabuco, Buenos Aires · <a href="https://wa.me/${WA}">WhatsApp +54 9 2352 52-5552</a></footer>
</body>
</html>
EOF
}

# ---------- páginas de producto (desde la ficha) ----------
generar_producto(){
  local id="$1" f="$DIR/fichas/$1.html"
  [ -f "$f" ] || { echo "Falta la ficha $f" >&2; exit 1; }
  local nom tipo para chips amb manejo dosis
  nom=$(grep -m1 '<h1' "$f" | txt)
  # el subtítulo solo si la ficha no lista cultivares (no se nombra genética ni su origen)
  if grep -q 'class="cultivar"' "$f"; then tipo=""; else tipo=$(grep -m1 'class="tipo"' "$f" | txt); fi
  para=$(grep -m1 'class="para"' "$f" | txt)
  chips=$(grep -m1 'class="chips"' "$f" | grep -o '<span>[^<]*</span>' | sed 's/<[^>]*>//g' | paste -sd'|' -)
  amb=$(grep -o '<tr><th>Ambientes</th><td>[^<]*</td>' "$f" | sed 's/.*<td>//;s/<\/td>//' || true)
  manejo=$(awk '/<ul class="manejo">/{on=1;next} on&&/<\/ul>/{on=0} on' "$f")
  dosis=$(awk '/<div class="dosis">/{on=1;n=0} on{print; n+=gsub(/<div/,"&"); n-=gsub(/<\/div>/,"&"); if(n<=0){on=0}}' "$f" | sed 's/ style="[^"]*"//g')

  local url="${BASE}${id}/" t d
  t="${nom}: semilla, ambientes y kilos por hectárea · FAN Seeds"
  d="${nom}${tipo:+ (${tipo,})}. ${para}"; d="${d:0:300}"
  local img="${BASE}media/producto/${id}-800.jpg"
  local ld="<script type=\"application/ld+json\">{\"@context\":\"https://schema.org\",\"@type\":\"Product\",\"name\":\"$(json_esc "$nom")\",\"description\":\"$(json_esc "$para")\",\"brand\":{\"@type\":\"Brand\",\"name\":\"FAN Seeds\"},\"category\":\"Semillas forrajeras\",\"image\":\"${img}\",\"url\":\"${url}\",\"manufacturer\":{\"@id\":\"https://www.fanseeds.com/#empresa\"}}</script>"

  mkdir -p "$DIR/$id"
  {
    cabeza "$t" "$d" "$url" "../" "$ld"
    echo "<nav class=\"pg-migas\"><a href=\"../#semillas\">Semillas</a> › ${nom}</nav>"
    echo "<h1>${nom}</h1>"
    [ -n "$tipo" ] && echo "<p class=\"pg-tipo\">${tipo}</p>"
    echo "<p class=\"pg-lead\">${para}</p>"
    if [ -n "$chips" ]; then echo "<ul class=\"pg-chips\">"; IFS='|' read -ra C <<< "$chips"; for c in "${C[@]}"; do echo "<li>$c</li>"; done; echo "</ul>"; fi
    echo "<img class=\"pg-foto\" src=\"../media/producto/${id}-800.jpg\" alt=\"${nom}\" width=\"800\" height=\"600\" loading=\"lazy\">"
    if [ -n "$amb" ]; then echo "<h2>En qué ambiente va</h2><p>${amb}.</p>"; fi
    if [ -n "$dosis" ]; then echo "<h2>Cuántos kilos sembrar</h2><p>Kilos por hectárea del INTA, con su fuente.</p>"; echo "$dosis"; fi
    echo "<h2>Cuándo sembrar y manejo</h2><ul>"; echo "$manejo"; echo "</ul>"
    echo "<p>Para ver qué sembrar en cada ambiente de tu zona: <a href=\"../zona/cuenca-del-salado/\">Qué sembrar en la Cuenca del Salado</a>.</p>"
    echo "<h2>Ficha técnica</h2><p><a href=\"../fichas/${id}.html\">Ver la ficha técnica de ${nom}</a> · <a href=\"../fichas/pdf/${id}.pdf\">Descargar la ficha en PDF</a></p>"
    echo "<div class=\"pg-contacto\"><p>¿Querés saber si ${nom} va en tu lote? Mandanos tu zona y un técnico de FAN Seeds te orienta.</p>$(boton_wa "Hola FAN Seeds, quiero consultar por ${nom}")</div>"
    pie
  } > "$DIR/$id/index.html"
  echo "producto: $DIR/$id/index.html"
}

# ---------- página de zona (desde zona-rec.js) ----------
generar_zona(){
  local slug="${1%%|*}" partido="${1#*|}" tmp; tmp="$(mktemp)"
  local u="file:///$(pwd -W)/herramientas/render-zona.html?js=../${DIR}/zona-rec.js&partido=$(url_enc "$partido")"
  timeout 90 "$EDGE" --headless=new --disable-gpu --allow-file-access-from-files --virtual-time-budget=8000 --dump-dom "$u" 2>/dev/null > "$tmp"
  grep -q '<section data-amb="alc"' "$tmp" || { echo "Edge no devolvió las tarjetas de $slug" >&2; exit 1; }
  local zona partidos
  zona=$(grep -o 'data-zona="[^"]*"' "$tmp" | head -1 | sed 's/data-zona="//;s/"$//')
  partidos=$(grep -o 'data-partidos="[^"]*"' "$tmp" | head -1 | sed 's/data-partidos="//;s/"$//' | sed 's/|/, /g' | sed 's/, \([^,]*\)$/ y \1/')
  local url="${BASE}zona/${slug}/"
  local t="Qué sembrar en la ${zona}: pasturas por ambiente · FAN Seeds"
  local d="Qué pasturas sembrar en la ${zona} en loma, media loma, bajo dulce y bajo alcalino, con los kilos por hectárea del INTA y su fuente."
  # tarjetas: sin su título (va un h2 por ambiente); los botones de especie llevan a su página o al catálogo
  local cuerpo; cuerpo=$(sed -n '/<div id="salida">/,$p' "$tmp" | perl -0pe '
    s/<script\b.*?<\/script>//gs; s/.*?<div id="salida">//s; s/<\/div>\s*<\/body>.*//s;
    s/<div data-zona="[^"]*" data-partidos="[^"]*">//;
    s/<section data-amb="([a-z]+)" data-nombre="([^"]+)">\s*<h3>[^<]*<\/h3>/<section class="pg-amb" id="$1"><h2>$2<\/h2>/g;
    s/<\/div>\s*$//;')
  for p in "${PRODUCTOS[@]}"; do cuerpo=$(printf '%s' "$cuerpo" | sed "s#href=\"\#${p}\"#href=\"../../${p}/\"#g"); done
  cuerpo=$(printf '%s' "$cuerpo" | sed 's#class="rz-chip" href="\#\([a-z0-9-]*\)"#class="rz-chip" href="../../\#\1"#g')
  mkdir -p "$DIR/zona/$slug"
  {
    cabeza "$t" "$d" "$url" "../../" ""
    echo "<nav class=\"pg-migas\"><a href=\"../../#por-zona\">Qué sembrar en tu zona</a> › ${zona}</nav>"
    echo "<h1>Qué sembrar en la ${zona}</h1>"
    echo "<p class=\"pg-lead\">Qué especies de nuestra línea van en cada ambiente, con cuántos kilos y cuándo sembrar, según el INTA. Cada dato lleva su fuente.</p>"
    echo "<p class=\"pg-partidos\"><b>Partidos:</b> ${partidos}.</p>"
    echo "<nav class=\"pg-ambs\" aria-label=\"Ambientes\"><a href=\"#loma\">Loma</a><a href=\"#media\">Media loma</a><a href=\"#dulce\">Bajo dulce</a><a href=\"#alc\">Bajo alcalino</a></nav>"
    printf '%s\n' "$cuerpo"
    echo "<div class=\"pg-contacto\"><p>Para ajustar estos datos a tu lote, mandanos el partido, el ambiente y el análisis de suelo, y un técnico de FAN Seeds te orienta.</p>$(boton_wa "Hola FAN Seeds, quiero consultar qué sembrar en la ${zona}")</div>"
    pie
  } > "$DIR/zona/$slug/index.html"
  rm -f "$tmp"
  echo "zona: $DIR/zona/$slug/index.html"
}

# ---------- enlaces y JSON-LD en el index ----------
reemplazar_bloque(){ # $1 archivo  $2 marca  $3 contenido
  local f="$1" m="$2" c="$3"
  grep -q "<!-- ${m}:inicio -->" "$f" || { echo "Falta la marca ${m} en $f" >&2; exit 1; }
  C="$c" perl -0pi -e 's/(<!-- '"$m"':inicio -->).*?(<!-- '"$m"':fin -->)/$1\n$ENV{C}\n$2/s' "$f"
}

for p in "${PRODUCTOS[@]}"; do generar_producto "$p"; done
for z in "${ZONAS[@]}"; do generar_zona "$z"; done

LP=""; for p in "${PRODUCTOS[@]}"; do n=$(grep -m1 '<h1' "$DIR/fichas/$p.html" | txt); LP+="${LP:+ · }<a href=\"${p}/\">${n}</a>"; done
reemplazar_bloque "$DIR/index.html" "paginas-producto" "<p class=\"paginas-seo\">Páginas de producto: ${LP}</p>"
LZ=""; for z in "${ZONAS[@]}"; do s="${z%%|*}"; n=$(grep -m1 '<h1>' "$DIR/zona/$s/index.html" | txt); LZ+="${LZ:+ · }<a href=\"zona/${s}/\">${n}</a>"; done
reemplazar_bloque "$DIR/index.html" "paginas-zona" "<p class=\"paginas-seo\">Por zona, ambiente por ambiente: ${LZ}</p>"
reemplazar_bloque "$DIR/index.html" "ld-empresa" "$ORG_LD"

# ---------- sitemap ----------
{
  echo '<?xml version="1.0" encoding="UTF-8"?>'
  echo '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
  echo "  <url><loc>${BASE}</loc><lastmod>${HOY}</lastmod></url>"
  for p in "${PRODUCTOS[@]}"; do echo "  <url><loc>${BASE}${p}/</loc><lastmod>${HOY}</lastmod></url>"; done
  for z in "${ZONAS[@]}"; do echo "  <url><loc>${BASE}zona/${z%%|*}/</loc><lastmod>${HOY}</lastmod></url>"; done
  echo '</urlset>'
} > "$DIR/sitemap.xml"
echo "sitemap: $DIR/sitemap.xml"
