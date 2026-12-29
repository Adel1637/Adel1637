#!/usr/bin/env bash
# Rendu complet d'un ou plusieurs films en style sombre : shared/finish.sh, puis la bande son « papier et encre ».
#   shared/produce.sh <film> [<film> ...]
set -euo pipefail
cd "$(dirname "$0")/.."
SK=$(ls -d /root/.claude/plugins/synced/*/*/skills/motion-reel | head -1)
for f in "$@"; do
  FMT=$(python3 -I -c "import json,sys; print(json.load(open(sys.argv[1]))['formats'][0])" "$f/film.json")
  # palette: « papier et encre » par défaut ; film.json "sound": "sfx-ad" pour les teasers de pub (quelques sons doux)
  PAL=$(python3 -I -c "import json,sys; print(json.load(open(sys.argv[1])).get('sound','sfx-paper'))" "$f/film.json")
  SFX=$PAL shared/finish.sh "$f"
  node "$SK/scripts/render.mjs" --film "$f" --format "$FMT" --hits >/dev/null
  if [ "$PAL" != sfx-ad ]; then node "shared/$PAL.mjs" "$f"; node "$SK/scripts/mix.mjs" "$f"
  else node shared/sfx-ad.mjs "$f"; fi   # peu de sons, volume bas : pas de mixage à -14 LUFS
  if [ "$FMT" = 16x9 ]; then
    node shared/covers.mjs "$f" "out/$f/covers" 16x9 youtube=Miniature-1920.png
    python3 -I -c "import sys; from PIL import Image; d=sys.argv[1]; Image.open(d+'/Miniature-1920.png').convert('RGB').resize((1280,720),Image.LANCZOS).save(d+'/Miniature-YouTube-1280x720.png')" "out/$f/covers"
  fi
done
