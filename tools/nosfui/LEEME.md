# Nos fui pues mijo: poner el video propio (instrucciones para Claude en el PC de Alex)

Hoy la página muestra un botón a YouTube (la canción con derechos bloquea el embebido). Con el export final de Alex el video se reproduce dentro del sitio.

1. Pregúntale a Alex la ruta del export y el segundo donde ARRANCA el magazine (en YouTube es 2365 = 39:25; si el export ya empieza en el magazine, es 0).
2. Desde la raíz del repo: `tools/nosfui/comprimir.sh /ruta/export.mov <inicio> [duracion]`
   - Calcula el bitrate para que el archivo pese ≤ 90 MB (GitHub rechaza archivos de más de 100 MB). Elige 1080/720/540p según cuánto dure el recorte.
   - Si avisa que la calidad sería mala, recorta una duración menor o súbelo a YouTube sin la canción.
   - Necesita ffmpeg y ffprobe.
3. `python3 tools/nosfui/activar.py <inicio>` cambia la entrada de YouTube por el mp4 propio en `js/data.js` y resta `<inicio>` a los segundos de `bloques` y `camaras`.
4. Probar `proyecto-nos-fui-pues-mijo.html` con Live Server: el monitor PROGRAMA reproduce dentro del sitio, la línea de tiempo se mueve y las cámaras 1-3 corren en silencio. Revisar en 390 px, tema claro/oscuro, ES/EN, sin errores de consola.
5. Quitar en CLAUDE.md el pendiente de «YouTube bloquea el video», y commit + push a `main`.
