#!/usr/bin/env bash
# Makes the site's photos from Will's iPhone originals (HEIC), which stay untouched where he keeps them.
# ffmpeg decodes HEIC (this ImageMagick can't); going through PNG drops all photo data, location included.
# Crops are in pixels of the 3024x4032 originals; 0.7417 = the 560x755 shape the pages are laid out for.
set -euo pipefail
cd "$(dirname "$0")/.."
PORTRAIT=/home/will/Downloads/Photos/IMG_4024.heic                       # shirt and tie, thumbs up (Will: "use this as my photo")
REPAIR=/home/will/Downloads/3927E2DE-4B17-4059-AF4B-DFC646A6C368.heif    # working on a laptop
FACE=/home/will/Pictures/Screenshots/Screenshot_20261121_200350.png       # his face for the header circle (his pick, 2026-12-18)
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
ffmpeg -v error -y -i "$PORTRAIT" -frames:v 1 "$tmp/p.png"
ffmpeg -v error -y -i "$REPAIR" -frames:v 1 "$tmp/r.png"
out=public/img
# portrait: him and the table, people in the back left out
for w in 560 960; do magick "$tmp/p.png" -crop 1865x2515+378+479 +repage -resize ${w}x -strip -quality 68 -define webp:method=6 "$out/will-portrait-$w.webp"; done
# face for the header circle and the share picture: his own pick (2026-12-18, replaced the zip one)
magick "$FACE" -crop 290x290+76+100 +repage -resize 112x112 -strip -quality 85 "$out/will-face.webp"
# repair: the sign at the top left is cropped off
for w in 560 960; do magick "$tmp/r.png" -crop 2802x3778+222+252 +repage -resize ${w}x -strip -quality 68 -define webp:method=6 "$out/will-repair-$w.webp"; done
# marketing page: his own 240SX job, used as example posts (4:5). The driveway shots stay out: they show the house.
opt="$HOME/Desktop/Will's Portfolio/page/photo-options"
job() { magick "$1" -auto-orient "${@:3}" -strip -quality 74 -define webp:method=6 "$out/$2"; }
job "$opt/2-car-and-hoist.jpg" job-car.webp -gravity south -crop 900x1125+0+0 +repage -resize 800x
job "$opt/1-engine-out.jpg" job-engine.webp -gravity north -crop 675x844+0+130 +repage
job "$opt/3-engine-bay.jpg" job-bay.webp -gravity center -crop 720x900+0+0 +repage -resize 675x
job "$HOME/Desktop/Youtube Videos/240 video/Photos-1-001/files/20261005_140716.jpg" job-filter.webp -gravity center -crop 3000x3750+0+0 +repage -resize 675x
ffmpeg -v error -y -ss 3.5 -i "$HOME/Videos/Shorts/pico-160gb.mp4" -frames:v 1 "$tmp/s.png" # the 3 million Short
job "$tmp/s.png" short-3m.webp -resize 640x
identify "$out"/will-portrait-*.webp "$out"/will-repair-*.webp "$out"/will-face.webp
