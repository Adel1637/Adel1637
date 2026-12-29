#!/usr/bin/env bash
# Refait seulement le son d'un film déjà rendu (images inchangées) : shared/resound.sh <film> [<film> ...]
set -euo pipefail
cd "$(dirname "$0")/.."
SK=$(ls -d /root/.claude/plugins/synced/*/*/skills/motion-reel | head -1)
for f in "$@"; do
  FMT=$(python3 -I -c "import json,sys; print(json.load(open(sys.argv[1]))['formats'][0])" "$f/film.json")
  node "$SK/scripts/render.mjs" --film "$f" --format "$FMT" --hits >/dev/null
  node shared/sfx-paper.mjs "$f"; node "$SK/scripts/mix.mjs" "$f"
done
