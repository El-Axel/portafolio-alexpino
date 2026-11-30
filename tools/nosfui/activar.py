#!/usr/bin/env python3
"""Cambia Nos fui pues mijo de «botón a YouTube» a «video propio». Uso: python3 tools/nosfui/activar.py [inicio_seg_usado_al_recortar]"""
import re, sys, os
os.chdir(os.path.join(os.path.dirname(__file__), "..", ".."))
ss = int(sys.argv[1]) if len(sys.argv) > 1 else 0
assert os.path.exists("assets/video/nosfui.mp4"), "Falta assets/video/nosfui.mp4: corre antes comprimir.sh"
d = open("js/data.js", encoding="utf-8").read()
new = '{ tipo: "local", src: "assets/video/nosfui.mp4", poster: "assets/poster/nosfui.jpg", titulo: "Nos fui pues mijo", inicio: 0 }'
d2, n = re.subn(r'\{\s*tipo:\s*"youtube",\s*id:\s*"pH4I3-CPcwU"[^}]*\}', new, d, count=1)
assert n == 1, "No encontré la entrada de YouTube de Nos fui en data.js"
# bloques y camaras están en segundos de YouTube; el recorte arrancó en `ss`, así que se restan
a = d2.index('id: "nosfui"'); b = d2.find('id: "', a + 12); b = len(d2) if b < 0 else b
seg = re.sub(r'(\bt:\s*)(\d+)', lambda m: m.group(1) + str(max(0, int(m.group(2)) - ss)), d2[a:b])
d2 = d2[:a] + seg + d2[b:]
open("js/data.js", "w", encoding="utf-8").write(d2)
print("Listo: video propio activado y segundos de bloques/camaras restados en", ss, "s. Revisa data.js (nosfui) y prueba la página.")
