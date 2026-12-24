#!/usr/bin/env bash
# Genera páginas estáticas para Google desde los datos que ya están en la web:
#   - producto: la ficha técnica (fichas/<id>.html), una página por ficha
#   - zona: las tarjetas de «Qué sembrar en tu zona» (zona-rec.js), renderizadas con Edge sin ventana
# Escribe <destino>/<id>/index.html, <destino>/zona/<slug>/index.html, <destino>/sitemap.xml
# y actualiza en <destino>/index.html los bloques entre marcas (enlaces y JSON-LD de la empresa).
#
# Uso:  bash herramientas/generar-paginas.sh prueba   (con noindex, en /prueba/)
#       bash herramientas/generar-paginas.sh raiz     (la web publicada; solo con el OK de Abel)
# Con «productos» como segundo dato no rehace las zonas (no usa Edge): generar-paginas.sh prueba productos
# No escribe nada a mano: si cambia una ficha o zona-rec.js, se vuelve a correr.
set -euo pipefail

DESTINO="${1:-prueba}"
RAIZ="$(cd "$(dirname "$0")/.." && pwd)"
cd "$RAIZ"
if [ "$DESTINO" = "prueba" ]; then
  DIR="prueba"; BASE="https://www.fanseeds.com/prueba/"; ROBOTS='<meta name="robots" content="noindex, nofollow">'
elif [ "$DESTINO" = "raiz" ]; then
  DIR="."; BASE="https://www.fanseeds.com/"; ROBOTS=""
else
  echo "Destino: prueba o raiz." >&2; exit 1
fi

# todas las fichas, en el orden del directorio
PRODUCTOS=(); for f in "$DIR"/fichas/*.html; do PRODUCTOS+=("$(basename "$f" .html)"); done
# zona: carpeta | nombre en zona-rec.js | cómo se nombra en una frase
ZONAS=(
  "norte|Norte de Buenos Aires|el norte de Buenos Aires"
  "oeste-arenoso|Oeste arenoso|el oeste arenoso de Buenos Aires"
  "cuenca-del-salado|Cuenca del Salado|la Cuenca del Salado"
  "sudeste|Sudeste|el sudeste de Buenos Aires"
  "sudoeste|Sudoeste|el sudoeste de Buenos Aires"
)
EDGE="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
WA="5492352525227"
HOY="$(date +%F)"

# ---------- utilidades ----------
url_enc(){ perl -e '$s=shift;$s=~s/([^A-Za-z0-9\-_.~])/sprintf("%%%02X",ord($1))/ge;print $s' "$1"; }
json_esc(){ perl -e '$s=shift;$s=~s/\\/\\\\/g;$s=~s/"/\\"/g;print $s' "$1"; }
txt(){ sed -e 's/<[^>]*>//g' -e 's/^[[:space:]]*//' -e 's/[[:space:]]*$//'; }
corto(){ perl -CSA -e '$s=shift;if(length($s)>158){$s=substr($s,0,155);$s=~s/\s+\S*$//;$s.="…"}print $s' "$1"; }
# subtítulo de la ficha sin cultivares, eventos ni tecnologías de terceros: solo la categoría
categoria(){ perl -CSA -e '
  $t=shift; @p=grep { !/INTA|tecnolog|Shield|Bt11|GA21|MIR162|Plus|variedad identificada/i } split / · /,$t;
  $t=join(" · ",@p);
  print $t if $t=~/^(Gram|Alfalfa|Avena|Sorgo|Ma[ií]z|Leguminosa|Setaria|Cruc|R[aá]bano|Tr[eé]bol|Verdeo|Triticale)/;' "$1"; }

ORG_LD=$(cat <<EOF
<script type="application/ld+json">{"@context":"https://schema.org","@type":"LocalBusiness","@id":"https://www.fanseeds.com/#empresa","name":"FAN Seeds","url":"https://www.fanseeds.com/","logo":"https://www.fanseeds.com/img/isotipo.png","description":"Semillas forrajeras, verdeos, sorgos, maíz y cultivos de servicio, con asesoramiento a campo. Base en Chacabuco.","address":{"@type":"PostalAddress","addressLocality":"Chacabuco","addressRegion":"Buenos Aires","addressCountry":"AR"},"telephone":"+54 9 2352 52-5227","email":"info@fanseeds.com","areaServed":"Región pampeana","contactPoint":{"@type":"ContactPoint","contactType":"ventas","telephone":"+54 9 2352 52-5227","url":"https://wa.me/${WA}"}}</script>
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
<footer class="pg-pie"><b>FAN Seeds</b> · Base en Chacabuco, Buenos Aires · <a href="https://wa.me/${WA}">WhatsApp +54 9 2352 52-5227</a></footer>
</body>
</html>
EOF
}
enlaces_zonas(){ # $1 profundidad
  local l="" z s n
  for z in "${ZONAS[@]}"; do s="${z%%|*}"; n="${z#*|}"; n="${n%%|*}"; l+="${l:+ · }<a href=\"$1zona/${s}/\">${n}</a>"; done
  echo "$l"
}

# nombre del catálogo (el de la ficha), sin «identificada/o»; el asterisco de la ficha es «inscripción en trámite»
nombre(){ grep -m1 "<h1" "$DIR/fichas/$1.html" | txt | sed "s/\*$//; s/ identificad[ao]$//"; }
# especie, para el title, cuando el nombre lleva el del producto
especie(){ case "$1" in
  cebadilla) echo "cebadilla criolla";; mostaza) echo "mostaza de cobertura";; rabano) echo "rábano de cobertura";;
  raigras-perenne) echo "raigrás perenne";; vicia-villosa) echo "vicia villosa";; trebol-blanco-zapican) echo "trébol blanco";;
  triticale-barbol) echo "triticale de ciclo intermedio";; triticale-ona) echo "triticale forrajero de ciclo largo";;
 esac; }

# carpeta de la página: el id de la ficha, o la especie cuando el id es largo
pagina(){ case "$1" in trebol-blanco-zapican) echo trebol-blanco;; triticale-barbol) echo triticale-ciclo-intermedio;; triticale-ona) echo triticale-ciclo-largo;; *) echo "$1";; esac; }

# foto de cada página: las dos fichas de triticale comparten la foto de la especie
foto(){ case "$1" in triticale-*) echo triticale;; *) echo "$1";; esac; }
# texto alternativo: el campo alt del catálogo (index.html); si no tiene, queda el nombre del producto
alt_foto(){ grep -m1 "^ {id:'$1',fam:" "$DIR/index.html" | grep -o "alt:'[^']*'" | sed "s/^alt:'//;s/'\$//" || true; }
# fotos generadas: la página aclara que son ilustrativas
ILUSTRATIVAS=" pasto-ovillo trebol-blanco-zapican lotus-tenuis avenas alfalfa-victoria alfalfa-aurora fan-173 fan-379-s fan-4120-fs fan-475-bmr triticale tricepiro rabano melilotus trebol-encarnado raigras-diploide raigras-tetraploide alfalfa-monarca "

# ---------- páginas de producto (desde la ficha) ----------
generar_producto(){
  local id="$1" f="$DIR/fichas/$1.html"
  local nom tipo para chips amb manejo dosis
  nom=$(nombre "$id"); local tramite=""; grep -m1 "<h1" "$f" | grep -q "\*" && tramite=1
  # sin cultivares, genética ni su origen: si la ficha lista cultivares no va el subtítulo
  if grep -q 'class="cultivar"' "$f"; then tipo=""; else tipo=$(categoria "$(grep -m1 'class="tipo"' "$f" | txt)"); fi
  para=$(grep -m1 'class="para"' "$f" | txt)
  chips=$(grep -m1 'class="chips"' "$f" | grep -o '<span>[^<]*</span>' | sed 's/<[^>]*>//g' | paste -sd'|' - || true)
  amb=$(grep -o '<tr><th>Ambientes</th><td>[^<]*</td>' "$f" | sed 's/.*<td>//;s/<\/td>//' || true)
  manejo=$(awk '/<ul class="manejo">/{on=1;next} on&&/<\/ul>/{on=0} on' "$f")
  dosis=$(awk '/<div class="dosis">/{on=1;n=0} on{print; n+=gsub(/<div/,"&"); n-=gsub(/<\/div>/,"&"); if(n<=0){on=0}}' "$f" | sed 's/ style="[^"]*"//g')

  local pg; pg=$(pagina "$id"); local url="${BASE}${pg}/" t d img="" ldimg=""
  local esp; esp=$(especie "$id"); if [ -n "$esp" ] && ! grep -qi "^${esp}" <<< "$nom"; then esp=" ${esp},"; else esp=""; fi
  if [ -n "$dosis" ]; then t="${nom}:${esp} ambientes y kilos por hectárea según el INTA · FAN Seeds"; else t="${nom}:${esp} semilla y ficha técnica · FAN Seeds"; fi
  d=$(corto "${nom}${tipo:+ (${tipo,})}. ${para}")
  local fo alt; fo=$(foto "$id"); alt=$(alt_foto "$fo"); alt="${alt:-$nom}"
  if [ -f "$DIR/media/producto/${fo}-800.jpg" ]; then
    img="../media/producto/${fo}-800.jpg"
    # un híbrido con foto ilustrativa no la declara a Google como foto del producto
    if [[ "$fo" != fan-* || "$ILUSTRATIVAS" != *" $fo "* ]]; then ldimg=",\"image\":\"${BASE}media/producto/${fo}-800.jpg\""; fi
  fi
  local ld="<script type=\"application/ld+json\">{\"@context\":\"https://schema.org\",\"@type\":\"Product\",\"name\":\"$(json_esc "$nom")\",\"description\":\"$(json_esc "$para")\",\"brand\":{\"@type\":\"Brand\",\"name\":\"FAN Seeds\"},\"category\":\"Semillas\"${ldimg},\"url\":\"${url}\",\"manufacturer\":{\"@id\":\"https://www.fanseeds.com/#empresa\"}}</script>"
  local sin='<p><span class="rz-sin">Sin dato todavía.</span> Consultá al técnico de FAN Seeds para tu zona.</p>'

  mkdir -p "$DIR/$pg"
  {
    cabeza "$t" "$d" "$url" "../" "$ld"
    echo "<nav class=\"pg-migas\"><a href=\"../#semillas\">Semillas</a> › ${nom}</nav>"
    echo "<h1>${nom}</h1>"
    [ -n "$tipo" ] && echo "<p class=\"pg-tipo\">${tipo}</p>"
    [ -n "$tramite" ] && echo "<p class=\"pg-tipo\">Inscripción en trámite.</p>"
    echo "<p class=\"pg-lead\">${para}</p>"
    if [ -n "$chips" ]; then echo "<ul class=\"pg-chips\">"; IFS='|' read -ra C <<< "$chips"; for c in "${C[@]}"; do echo "<li>$c</li>"; done; echo "</ul>"; fi
    [ -n "$img" ] && echo "<img class=\"pg-foto\" src=\"${img}\" alt=\"${alt}\" width=\"800\" height=\"600\" loading=\"lazy\">"
    if [ -n "$img" ] && [[ "$ILUSTRATIVAS" == *" $fo "* ]]; then echo "<p class=\"pg-ilus\">Imagen ilustrativa.</p>"; fi
    if [ -n "$amb" ]; then echo "<h2>En qué ambiente va</h2><p>${amb}.</p>"; fi
    echo "<h2>Cuántos kilos sembrar</h2>"
    if [ -n "$dosis" ]; then echo "<p>Kilos por hectárea del INTA, con su fuente.</p>"; echo "$dosis"; else echo "$sin"; fi
    echo "<h2>Cuándo sembrar y manejo</h2>"
    if [ -n "$manejo" ]; then echo "<ul>"; echo "$manejo"; echo "</ul>"; else echo "$sin"; fi
    # maíz y sorgo (fan-*): las zonas son de pasturas, no van
    [[ "$id" == fan-* ]] || echo "<h2>Qué sembrar en tu zona</h2><p>Ambiente por ambiente, con los datos del INTA: $(enlaces_zonas "../").</p>"
    echo "<h2>Ficha técnica</h2><p><a href=\"../fichas/${id}.html\">Ver la ficha técnica de ${nom}</a> · <a href=\"../fichas/pdf/${id}.pdf\">Descargar la ficha en PDF</a></p>"
    echo "<div class=\"pg-contacto\"><p>¿Querés saber si ${nom} va en tu lote? Mandanos tu zona y un técnico de FAN Seeds te orienta.</p>$(boton_wa "Hola FAN Seeds, quiero consultar por ${nom}")</div>"
    pie
  } > "$DIR/$pg/index.html"
}

# ---------- página de zona (desde zona-rec.js) ----------
generar_zona(){
  local slug="${1%%|*}" resto="${1#*|}"; local zona="${resto%%|*}" frase="${resto#*|}" tmp; tmp="$(mktemp)"
  local u="file:///$(pwd -W)/herramientas/render-zona.html?js=../${DIR#./}${DIR:+/}zona-rec.js&zona=$(url_enc "$zona")"
  timeout 120 "$EDGE" --headless=new --disable-gpu --allow-file-access-from-files --virtual-time-budget=20000 --dump-dom "$u" 2>/dev/null > "$tmp"
  grep -q 'class="pg-amb" id="[a-z0-9-]*alc"' "$tmp" || { echo "Edge no devolvió las tarjetas de $zona" >&2; exit 1; }
  local y='s/|/, /g; s/, \([^,]*\)$/ y \1/'
  local partidos sindato
  partidos=$(grep -o 'data-partidos="[^"]*"' "$tmp" | head -1 | sed 's/data-partidos="//;s/"$//' | sed "$y")
  sindato=$(grep -o 'data-sindato="[^"]*"' "$tmp" | head -1 | sed 's/data-sindato="//;s/"$//' | sed "$y")
  local url="${BASE}zona/${slug}/"
  local t="Qué sembrar en ${frase}: pasturas por ambiente · FAN Seeds"
  local d="Qué pasturas sembrar en ${frase} en loma, media loma, bajo dulce y bajo alcalino, con los kilos por hectárea del INTA y su fuente."
  # cuerpo: lo que dejó el render, sin scripts; los botones de especie llevan a su página
  local cuerpo; cuerpo=$(perl -0ne '
    s/<script\b.*?<\/script>//gs; /<div id="salida">(.*)<\/div>\s*<\/body>/s or die; $_=$1;
    s/<div id="datos"[^>]*><\/div>//; print' "$tmp")
  local mapa=""; for p in "${PRODUCTOS[@]}"; do mapa+="$p=$(pagina "$p") "; done
  cuerpo=$(printf "%s" "$cuerpo" | MAPA="$mapa" perl -pe 'BEGIN{%m=map{split/=/} split / /,$ENV{MAPA}} s#class="rz-chip" href="\#([a-z0-9-]+)"#"class=\"rz-chip\" href=\"../../".($m{$1} ? "$m{$1}/" : "\#$1")."\""#ge')
  mkdir -p "$DIR/zona/$slug"
  {
    cabeza "$t" "$d" "$url" "../../" ""
    echo "<nav class=\"pg-migas\"><a href=\"../../#por-zona\">Qué sembrar en tu zona</a> › ${zona}</nav>"
    echo "<h1>Qué sembrar en ${frase}</h1>"
    echo "<p class=\"pg-lead\">Qué especies de nuestra línea van en cada ambiente, con cuántos kilos y cuándo sembrar, según el INTA. Cada dato lleva su fuente.</p>"
    echo "<p class=\"pg-partidos\"><b>Partidos:</b> ${partidos}.</p>"
    [ -n "$sindato" ] && echo "<p class=\"pg-partidos\"><b>Sin dato todavía del INTA para</b> ${sindato}. Consultá al técnico de FAN Seeds.</p>"
    printf '%s\n' "$cuerpo"
    echo "<div class=\"pg-contacto\"><p>Para ajustar estos datos a tu lote, mandanos el partido, el ambiente y el análisis de suelo, y un técnico de FAN Seeds te orienta.</p>$(boton_wa "Hola FAN Seeds, quiero consultar qué sembrar en ${frase}")</div>"
    pie
  } > "$DIR/zona/$slug/index.html"
  rm -f "$tmp"
  echo "zona: $DIR/zona/$slug/index.html"
}

# ---------- enlaces y JSON-LD en el index ----------
reemplazar_bloque(){ # $1 archivo  $2 marca  $3 contenido
  local f="$1" m="$2" c="$3"
  grep -q "<!-- ${m}:inicio -->" "$f" || { echo "Falta la marca ${m} en $f" >&2; exit 1; }
  C="$c" perl -0pi -e 's/(<!-- '"$m"':inicio -->).*?(<!-- '"$m"':fin -->)/$1."\n".($ENV{C} eq "" ? "" : "$ENV{C}\n").$2/se' "$f"
}

for p in "${PRODUCTOS[@]}"; do generar_producto "$p"; done
echo "productos: ${#PRODUCTOS[@]}"
[ "${2:-}" = "productos" ] || for z in "${ZONAS[@]}"; do generar_zona "$z"; done

# la portada no lleva listas de enlaces (pedido de Abel, 21/12): las páginas se encuentran por sitemap.xml.
# Se vacían los bloques, sin ocultarlos con CSS.
reemplazar_bloque "$DIR/index.html" "paginas-producto" ""
reemplazar_bloque "$DIR/index.html" "paginas-zona" ""
reemplazar_bloque "$DIR/index.html" "ld-empresa" "$ORG_LD"

# ---------- sitemap ----------
{
  echo '<?xml version="1.0" encoding="UTF-8"?>'
  echo '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
  echo "  <url><loc>${BASE}</loc><lastmod>${HOY}</lastmod></url>"
  for p in "${PRODUCTOS[@]}"; do echo "  <url><loc>${BASE}$(pagina "$p")/</loc><lastmod>${HOY}</lastmod></url>"; done
  for z in "${ZONAS[@]}"; do echo "  <url><loc>${BASE}zona/${z%%|*}/</loc><lastmod>${HOY}</lastmod></url>"; done
  for p in "${PRODUCTOS[@]}"; do echo "  <url><loc>${BASE}fichas/${p}.html</loc><lastmod>${HOY}</lastmod></url>"; done
  echo '</urlset>'
} > "$DIR/sitemap.xml"
echo "sitemap: $DIR/sitemap.xml"
