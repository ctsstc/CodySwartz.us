#!/bin/sh
# Builds public/images/og-image.png, the social card, from the page artwork.
# The card is laid out at 1200x630 and drawn at twice that, so it stays sharp on dense screens.
# Needs rsvg-convert and ImageMagick 7. Set FONT to a bold TTF if Arial Bold is elsewhere.
set -eu

root="$(cd "$(dirname "$0")/.." && pwd)"
images="$root/public/images"
font="${FONT:-/System/Library/Fonts/Supplemental/Arial Bold.ttf}"
dark="#333333"
orange="orange"
scale=2

# The mark and the greeting, in the 1200x630 layout.
left=90
mark_size=72
mark_gap=20
# Centers the mark on the capitals of the two lines.
mark_top=177
title_left=$((left + mark_size + mark_gap))
title_size=64
line_one_top=150
line_two_top=230
# The width of "I'm " at the title's size, where the name starts.
name_indent=105

work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

# A length from the 1200x630 layout, in output pixels.
px() { echo $(($1 * scale)); }

rsvg-convert -w "$(px 1500)" "$images/mountains.svg" -o "$work/mountains.png"
rsvg-convert -h "$(px 400)" "$images/snowboarder.svg" -o "$work/snowboarder.png"
rsvg-convert -w "$(px $mark_size)" "$images/favicon.svg" -o "$work/favicon.png"

# Keep the full colors: cutting to a palette (-colors) dithers the flat fills into speckle.
magick -size "$(px 1200)x$(px 630)" xc:white \
  \( "$work/mountains.png" -gravity center -crop "$(px 1200)x+0+0" +repage \) \
  -gravity south -composite \
  "$work/snowboarder.png" -gravity northeast -geometry "+$(px 130)+$(px 50)" -composite \
  "$work/favicon.png" -gravity northwest -geometry "+$(px $left)+$(px $mark_top)" -composite \
  -font "$font" -gravity northwest -pointsize "$(px $title_size)" \
  -fill "$dark" -annotate "+$(px $title_left)+$(px $line_one_top)" "Hello there," \
  -fill "$dark" -annotate "+$(px $title_left)+$(px $line_two_top)" "I'm" \
  -fill "$orange" -annotate "+$(px $((title_left + name_indent)))+$(px $line_two_top)" "Cody Swartz" \
  -strip -depth 8 -define png:compression-level=9 \
  "$images/og-image.png"

magick identify "$images/og-image.png"
