#!/bin/sh
# R.A.A. – RAA Anti Auction, 12 December: posters in English and Latvian.
# Curtains from documents/img/curtains.jpeg (the RAA pop-up venue post), text
# and logo removed, flipped so they rise from below; the duck under the glass
# dome from frontend/public/assets/anti-auction/poster-primitive.png.
#
# Run from the repo root:  sh documents/src/anti-auction/make-posters.sh
# Writes frontend/public/assets/anti-auction/poster{,-lv}{,-mid,-thumb}.jpg
set -e

OUT=frontend/public/assets/anti-auction
TMP=${TMPDIR:-/tmp}/raa-anti-auction
mkdir -p "$TMP"

BG='#B03B29'      # background red of the curtain post
DARK='#2B120E'    # dark brown of its "R A A"
CREAM='#FFE3CA'   # its cream text
BOLD='/System/Library/Fonts/Supplemental/Arial Bold.ttf'
BLACK='/System/Library/Fonts/Supplemental/Arial Black.ttf'

# Curtains: blank out the middle (text) and the Veldze logo, flip vertically,
# then clear two letter fragments that overlapped the strips.
magick documents/img/curtains.jpeg -fill "$BG" \
  -draw "rectangle 272,0 836,1350" -draw "rectangle 600,1205 893,1320" \
  -flip -draw "rectangle 200,430 285,575" -draw "rectangle 822,475 878,580" \
  "$TMP/curtains.png"

# Veldze logo, cut from the original post (dark brown on red).
magick documents/img/curtains.jpeg -crop 250x95+636+1212 +repage "$TMP/veldze.png"

# Dome with duck and platter, trimmed, 600 px high.
magick "$OUT/poster-primitive.png" -trim +repage -resize x600 "$TMP/dome.png"

# poster <file> <subtitle> <date> <l1> <l2> <l3> <l4> <l5> <address>
poster() {
  magick "$TMP/curtains.png" \
    "$TMP/dome.png" -gravity north -geometry +0+300 -composite \
    -font "$BLACK" -fill "$DARK" -kerning 28 -pointsize 120 \
      -annotate +0+40 'R.A.A.' \
    -font "$BOLD" -fill "$CREAM" -kerning 4 -pointsize 44 \
      -annotate +0+185 "$2" \
    -fill "$DARK" -kerning 1 -pointsize 34 -annotate +0+245 "$3" \
    -fill "$CREAM" -kerning 0 -pointsize 30 \
      -annotate +0+930 "$4" -annotate +0+968 "$5" \
    -pointsize 24 -annotate +0+1030 "$6" -annotate +0+1062 "$7" \
    -fill "$DARK" -pointsize 30 -annotate +0+1122 "$8" \
    -fill "$CREAM" -pointsize 26 -annotate +0+1180 "$9" \
    "$TMP/veldze.png" -gravity south -geometry +0+25 -composite \
    -quality 92 "$OUT/$1.jpg"
  magick "$OUT/$1.jpg" -resize 540x675 -quality 85 "$OUT/$1-mid.jpg"
  magick "$OUT/$1.jpg" -resize 240x300 -quality 80 "$OUT/$1-thumb.jpg"
}

poster poster 'RAA ANTI AUCTION' '12 DECEMBER · 16:00–20:00' \
  '19:00 PERFORMANCE BY' 'KATERINA DEMENTEVA' \
  'GUIDED BY LEONHARD HORSTMEYER' '& VALTERS LIBERTS' \
  'DINNER AFTERWARDS · DM US' 'MATĪSA IELA 8'

poster poster-lv 'RAA ANTI-IZSOLE' '12. DECEMBRIS · 16:00–20:00' \
  '19:00 PERFORMANCE –' 'KATERINA DEMENTEVA' \
  'VADA LEONHARD HORSTMEYER' 'UN VALTERS LIBERTS' \
  'VAKARIŅAS PĒC TAM · RAKSTI DM' 'MATĪSA IELA 8'

echo "Posters written to $OUT"
