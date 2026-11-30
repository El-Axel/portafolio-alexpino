#!/usr/bin/env bash
# Uso: tools/nosfui/comprimir.sh /ruta/al/export-maximo.mov [inicio_seg] [duracion_seg]
#  - inicio_seg: segundo del export donde ARRANCA el magazine (en YouTube: 2365). Por defecto 0.
#  - duracion_seg: cuánto dura el recorte. Por defecto, hasta el final.
# Sale: assets/video/nosfui.mp4 (H.264 + AAC, faststart, <= 95 MB para que GitHub lo acepte) y assets/poster/nosfui.jpg
set -euo pipefail
IN="${1:?Falta el archivo de entrada}"; SS="${2:-0}"; DUR="${3:-}"
cd "$(dirname "$0")/../.."
TOTAL=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$IN"); TOTAL=${TOTAL%.*}
LEN=${DUR:-$((TOTAL-SS))}
MAXMB=90; AUD=96                                   # kbps de audio
VBR=$(( (MAXMB*8192/LEN) - AUD ))                  # kbps de video que caben en 90 MB
[ "$VBR" -gt 3500 ] && VBR=3500
echo ">> Recorte: ${LEN}s desde ${SS}s  ·  video a ${VBR} kbps"
if   [ "$VBR" -ge 1500 ]; then H=1080
elif [ "$VBR" -ge 700  ]; then H=720
else H=540; fi
[ "$VBR" -lt 450 ] && echo "!! Con ese peso la calidad sería mala. Pasa una DURACIÓN más corta (3.er parámetro) o sube el video a YouTube sin la canción."
echo ">> Alto de salida: ${H}p"
mkdir -p assets/video assets/poster
ARGS=(-ss "$SS"); [ -n "$DUR" ] && ARGS+=(-t "$DUR")
ffmpeg -y "${ARGS[@]}" -i "$IN" -vf "scale=-2:${H}" -c:v libx264 -preset slow -b:v "${VBR}k" -maxrate "$((VBR*3/2))k" -bufsize "$((VBR*3))k" \
  -pix_fmt yuv420p -profile:v high -c:a aac -b:a "${AUD}k" -ac 2 -movflags +faststart assets/video/nosfui.mp4
ffmpeg -y -ss 12 -i assets/video/nosfui.mp4 -frames:v 1 -vf "scale=1280:-2" -q:v 3 assets/poster/nosfui.jpg
ls -lh assets/video/nosfui.mp4
echo ">> Siguiente: python3 tools/nosfui/activar.py $SS"
