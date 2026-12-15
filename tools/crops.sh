#!/bin/bash
# Crop IG bandas de logos/sellos + color grade consistente, export WebP 1600/800.
set -e
SRC="$HOME/clientes/petro-uranium/work/media-src/fotos"
FR="$HOME/clientes/petro-uranium/work/media-src/frames-del-video"
OUT="$HOME/clientes/petro-uranium/site/media/img"
TMP="$HOME/clientes/petro-uranium/work/crops"
mkdir -p "$OUT" "$TMP"

# crop: offY_H (x siempre 0, ancho completo 1320). Zonas limpias medidas a ojo de las vistas.
crop_and_grade () {
  local in="$1" out="$2" oy="$3" oh="$4" ox="$5" ow="$6"
  ffmpeg -y -v error -i "$in" -vf "crop=$ow:$oh:$ox:$oy,scale=1600:-2,eq=contrast=1.06:saturation=1.04:brightness=0.01,colorbalance=rs=0.02:bs=-0.02,unsharp=5:5:0.6" -frames:v 1 -q:v 2 "$TMP/$out.jpg"
  cwebp -quiet -q 82 "$TMP/$out.jpg" -o "$OUT/$out.webp"
  sips -Z 720 "$TMP/$out.jpg" --out "$TMP/$out-sm.jpg" >/dev/null 2>&1 || ffmpeg -y -v error -i "$TMP/$out.jpg" -vf scale=720:-2 "$TMP/$out-sm.jpg"
  cwebp -quiet -q 78 "$TMP/$out-sm.jpg" -o "$OUT/$out-sm.webp"
}

# 02 wireline: zona limpia = centro (técnica roja + equipos), sin titular ni curva roja inferior
crop_and_grade "$SRC/02-wireline-grua-campo.jpg" "wireline" 300 700 0 1320
# 03 medición dos técnicos: recorte de las dos tomas (sin header IN GOD WE TRUST ni footer)
crop_and_grade "$SRC/03-medicion-campo-dos-tecnicos.jpg" "medicion-a" 320 760 20 610
crop_and_grade "$SRC/03-medicion-campo-dos-tecnicos.jpg" "medicion-b" 400 780 630 670
# 04 equipo completo: recorte del grupo (sin logo arriba ni banda roja abajo)
crop_and_grade "$SRC/04-equipo-completo-dia-trabajador-petrolero.jpg" "equipo" 330 560 40 1240
# 05 separador técnicos: centro de la toma
crop_and_grade "$SRC/05-separador-tecnicos-mechurrio.jpg" "separador-equipo" 60 1100 0 1320
# 06 inspección válvulas: centro
crop_and_grade "$SRC/06-separador-inspeccion-valvulas.jpg" "separador-valvulas" 60 1100 0 1320
# 07 equipo trabajando: centro
crop_and_grade "$SRC/07-separador-equipo-trabajando.jpg" "separador-trabajo" 60 1100 0 1320
# 08 inspección SAMH: la foto interior (sin header/footer)
crop_and_grade "$SRC/08-inspeccion-con-samh.jpg" "samh" 250 780 60 1200
# 09 tanque escotilla: zona alta (técnica sobre tanque), sin banda de sellos
crop_and_grade "$SRC/09-tanque-inspeccion-escotilla.jpg" "tanque" 60 1100 0 1320
# 10 técnicos bandera: centro
crop_and_grade "$SRC/10-tecnicos-campo-bandera.jpg" "bandera" 60 1100 0 1320
# 11 unidad well testing: solo la parte baja del post (la unidad)
crop_and_grade "$SRC/11-contactanos-unidad-well-testing.jpg" "unidad-well-testing" 1150 440 0 1320
# Frames del reel: recortar cabecera logo + bandas rojas (zone 1320x1626)
# well testing: cuerpo del frame sin titular rojo (arriba) ni texto blanco (abajo)
crop_and_grade "$FR/well-testing-automatizado.jpg" "well-testing" 500 560 420 880
# vacuum: camión, sin bandas rojas
crop_and_grade "$FR/acarreo-de-fluidos-vacuum.jpg" "vacuum" 500 620 0 1320
# echometer: técnica con equipo, sin banner rojo ni texto
crop_and_grade "$FR/echometer.jpg" "echometer" 120 800 0 1320
# transporte: carretera + camioneta al atardecer, sin textos
crop_and_grade "$FR/transporte-ejecutivo.jpg" "transporte" 620 560 0 1320
# LAG: frame real del reel (técnica midiendo), sin bandas rojas
crop_and_grade "$FR/../frames-del-video/well-testing-automatizado.jpg" "lag-src" 420 700 330 990 2>/dev/null || true
# El frame LAG real está en el reel seg ~13: extraer directo del video
ffmpeg -y -v error -ss 13 -i "$HOME/clientes/petro-uranium/work/media-src/video/reel-servicios.mov" -frames:v 1 -vf "crop=1320:700:330:430" -q:v 2 "$TMP/lag.jpg"
ffmpeg -y -v error -i "$TMP/lag.jpg" -vf "scale=1600:-2,eq=contrast=1.06:saturation=1.04:brightness=0.01,colorbalance=rs=0.02:bs=-0.02,unsharp=5:5:0.6" -frames:v 1 -q:v 2 "$TMP/lag-g.jpg"
cwebp -quiet -q 82 "$TMP/lag-g.jpg" -o "$OUT/lag.webp"
sips -Z 720 "$TMP/lag-g.jpg" --out "$TMP/lag-sm.jpg" >/dev/null 2>&1
cwebp -quiet -q 78 "$TMP/lag-sm.jpg" -o "$OUT/lag-sm.webp"
# 01 LAG (stock): solo versión pequeña de apoyo para la tarjeta LAG alternativa
crop_and_grade "$SRC/01-lag-levantamiento-artificial-gas.jpg" "lag-stock" 380 900 380 640
# Hero: well testing unidad completa (frame limpio del video seg 3)
ffmpeg -y -v error -ss 3 -i "$HOME/clientes/petro-uranium/work/media-src/video/reel-servicios.mov" -frames:v 1 -vf "crop=1320:900:0:300" -q:v 2 "$TMP/hero-unit.jpg"
ffmpeg -y -v error -i "$TMP/hero-unit.jpg" -vf "scale=1920:-2,eq=contrast=1.08:saturation=1.05,unsharp=5:5:0.5" -frames:v 1 -q:v 2 "$TMP/hero-unit-g.jpg"
cwebp -quiet -q 84 "$TMP/hero-unit-g.jpg" -o "$OUT/hero-unit.webp"
sips -Z 720 "$TMP/hero-unit-g.jpg" --out "$TMP/hero-unit-sm.jpg" >/dev/null 2>&1
cwebp -quiet -q 78 "$TMP/hero-unit-sm.jpg" -o "$OUT/hero-unit-sm.webp"
echo OK; ls -la "$OUT" | head -40
