#!/usr/bin/env bash
# Dossier de livraison + zip d'un sujet (carrousel, Short, vidéo longue, couvertures, textes).
# Nom = celui du contenu seulement, sans « AG-Studio » (demande d'Adel, 29 déc. 2026).
#   shared/package.sh <key> <Nom-du-sujet> <dossier des images Slide-0N.png>
set -euo pipefail
cd "$(dirname "$0")/.."
KEY=$1; NAME=$2; SL=$3; D=livraisons/$NAME
rm -rf "$D" "$D.zip"; mkdir -p "$D"/{1-Carrousel-TikTok,2-Short-YouTube,3-Video-longue-YouTube}
cp "$SL"/Slide-*.png "$D/1-Carrousel-TikTok/"
cp "out/$KEY-short/final.mp4" "$D/2-Short-YouTube/${NAME}_Short.mp4"; cp "out/$KEY-short/covers/Couverture-YouTube-Shorts.png" "$D/2-Short-YouTube/Couverture-Short-1080x1920.png"
cp "out/$KEY-long/final.mp4" "$D/3-Video-longue-YouTube/${NAME}_Video-longue.mp4"; cp "out/$KEY-long/covers/Miniature-YouTube-1280x720.png" "$D/3-Video-longue-YouTube/"
cp "carousels/$KEY/Textes-publication.txt" "$D/"
(cd livraisons && zip -qr "$NAME.zip" "$NAME"); du -h "$D.zip"
