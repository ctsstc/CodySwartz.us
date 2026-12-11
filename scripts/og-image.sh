#!/bin/sh
# Builds public/images/og-image.png, the 1200x630 social card, from the page artwork.
# Needs rsvg-convert and ImageMagick 7. Set FONT to a bold TTF if Arial Bold is elsewhere.
set -eu

root="$(cd "$(dirname "$0")/.." && pwd)"
images="$root/public/images"
font="${FONT:-/System/Library/Fonts/Supplemental/Arial Bold.ttf}"
dark="#333333"
orange="orange"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

rsvg-convert -w 1500 "$images/mountains.svg" -o "$work/mountains.png"
rsvg-convert -h 400 "$images/snowboarder.svg" -o "$work/snowboarder.png"
rsvg-convert -w 72 "$images/favicon.svg" -o "$work/favicon.png"

magick -size 1200x630 xc:white \
  \( "$work/mountains.png" -gravity center -crop 1200x+0+0 +repage \) \
  -gravity south -composite \
  "$work/snowboarder.png" -gravity northeast -geometry +130+50 -composite \
  "$work/favicon.png" -gravity northwest -geometry +90+56 -composite \
  -font "$font" -gravity northwest \
  -fill "$dark" -pointsize 64 -annotate +90+150 "Hello there," \
  -fill "$dark" -pointsize 64 -annotate +90+230 "I'm" \
  -fill "$orange" -pointsize 64 -annotate +195+230 "Cody Swartz" \
  -strip -depth 8 -colors 64 -define png:compression-level=9 \
  "$images/og-image.png"

magick identify "$images/og-image.png"
