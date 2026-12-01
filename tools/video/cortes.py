"""
Cortes de video para la web (pedido de Alex, dic. 2026).

Cada video largo que antes se veía desde YouTube pasa a ser un CORTE local
(45–60 s) que se reproduce dentro del sitio, con línea de tiempo real; el
video completo sigue en YouTube (botón «Ver completo en YouTube»).

Ajustes de compresión = los de HandBrake (x264, CRF, preset slow), con dos
cosas pensadas para la web:
  - un fotograma clave por segundo (-g = fps): el cabezal de la línea de
    tiempo salta al instante a cualquier punto;
  - +faststart: el video empieza a sonar antes de bajar entero.

Uso (desde la raíz del repo; necesita ffmpeg, ffprobe y yt-dlp):
  python tools/video/cortes.py bajar      # descarga lo de YouTube a Videos/yt (fuera de git)
  python tools/video/cortes.py cortar     # comprime los cortes a assets/video/cortes + pósteres
  python tools/video/cortes.py todo
"""
import json, os, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
RAW = os.path.join(ROOT, "Videos")          # material en bruto (en .gitignore)
YT = os.path.join(RAW, "yt")
OUT = os.path.join(ROOT, "assets", "video", "cortes")
POS = os.path.join(ROOT, "assets", "poster", "cortes")

# id      fuente (yt:ID o archivo en Videos/)            inicio  duración  póster(s dentro del corte)
JOBS = [
    # Austin Marchese: el gancho de cada video (donde se ve la edición de retención)
    ("austin-01", "yt:BZluE67z1MA", 0, 45, None),
    ("austin-02", "yt:DMlBzXvG22g", 0, 45, None),
    ("austin-03", "yt:CNsP0mi1DLw", 0, 45, None),
    ("austin-04", "yt:QsU0f-547rQ", 0, 45, None),
    ("austin-05", "yt:g6tmqwTULk8", 0, 45, None),
    # Videoclips: 45 s alrededor de la parte más fuerte de la canción (inicio "auto")
    ("clip-amor-de-calle", "yt:4RtfGuRQXYw", "auto", 45, None),
    ("clip-otro-amanecer", "yt:Yv687H7gZnk", "auto", 45, None),
    ("clip-casualidad", "yt:zzhdbEWIKj8", "auto", 45, None),
    ("clip-distante-amor", "yt:e9Jl1wr8j24", "auto", 45, None),
    ("clip-noche-de-sabado", "yt:2KBNRGW3v3w", "auto", 45, None),
    # Paisajes Íntimos (Ckabai): archivos de Alex
    ("paisajes-01", "Paisajes Íntimos, Cuenca media del Río Otún 2025 - Ckabai.mp4", 60, 60, 20),
    ("paisajes-02", "Paisajes Íntimas Santa Rosa de Cabal 2025.mp4", 60, 60, 20),
    # Pregón de la plaza: el tráiler entero
    ("pregon-trailer", "Trailer - Pregón de la Plaza.mp4", 0, None, 6),
]
# Austin: solo hace falta el arranque; se baja un poco más por si hay que mover el corte
YT_SECTION = {"BZluE67z1MA": 70, "DMlBzXvG22g": 70, "CNsP0mi1DLw": 70, "QsU0f-547rQ": 70, "g6tmqwTULk8": 70}


def run(cmd):
    print(">", " ".join(cmd)); subprocess.run(cmd, check=True)


def probe(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration:stream=codec_type,r_frame_rate",
                          "-of", "json", path], capture_output=True, text=True, check=True).stdout
    j = json.loads(out)
    fps = 30.0
    for s in j["streams"]:
        if s["codec_type"] == "video":
            n, d = s["r_frame_rate"].split("/"); fps = float(n) / float(d or 1)
    has_audio = any(s["codec_type"] == "audio" for s in j["streams"])
    return float(j["format"]["duration"]), min(fps, 30.0), has_audio


def yt_file(vid):
    for f in os.listdir(YT):
        if f.startswith(vid + ".") and f.endswith((".mp4", ".mkv", ".webm")): return os.path.join(YT, f)
    return None


def bajar():
    os.makedirs(YT, exist_ok=True)
    for _, src, *_ in JOBS:
        if not src.startswith("yt:"): continue
        vid = src[3:]
        if yt_file(vid): print("ya está:", vid); continue
        cmd = ["yt-dlp", "--no-warnings", "-f", "bv*[height<=1080][ext=mp4]+ba[ext=m4a]/b[height<=1080]",
               "--merge-output-format", "mp4", "--write-thumbnail", "--convert-thumbnails", "jpg",
               "-o", os.path.join(YT, "%(id)s.%(ext)s")]
        if vid in YT_SECTION: cmd += ["--download-sections", "*0-%d" % YT_SECTION[vid]]
        url = "https://www.youtube.com/watch?v=" + vid
        print(">", " ".join(cmd + [url]))
        if subprocess.run(cmd + [url]).returncode:
            # a veces YouTube responde 403 a un formato: se reintenta con cualquier mp4 ≤1080p
            print("reintento con otro formato:", vid)
            subprocess.run(["yt-dlp", "--no-warnings", "-f", "bv*[height<=1080]+ba/b[height<=1080]", "--merge-output-format", "mp4",
                            "-o", os.path.join(YT, "%(id)s.%(ext)s")] + (["--download-sections", "*0-%d" % YT_SECTION[vid]] if vid in YT_SECTION else []) + [url])


def loudest(path, length):
    """Segundo donde empieza la ventana de `length` s con más volumen (el coro, casi siempre)."""
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", path, "-af",
                        "aresample=8000,asetnsamples=8000,astats=metadata=1:reset=1,ametadata=print:key=lavfi.astats.Overall.RMS_level",
                        "-f", "null", "-"], capture_output=True, text=True)
    lv = []
    for line in r.stderr.splitlines():
        if "RMS_level=" in line:
            v = line.split("=")[-1]
            lv.append(-120.0 if v in ("-inf", "inf") else float(v))
    if len(lv) <= length: return 0
    lin = [10 ** (x / 20) for x in lv]
    best, bi = -1, 0
    for i in range(int(len(lin) * .12), len(lin) - length):   # no arranca en la intro
        s = sum(lin[i:i + length])
        if s > best: best, bi = s, i
    return max(0, bi - 2)


def cortar():
    os.makedirs(OUT, exist_ok=True); os.makedirs(POS, exist_ok=True)
    report = []
    for name, src, start, length, pt in JOBS:
        path = yt_file(src[3:]) if src.startswith("yt:") else os.path.join(RAW, src)
        if not path or not os.path.exists(path): print("FALTA:", src); continue
        dur, fps, has_audio = probe(path)
        if start == "auto": start = loudest(path, length)
        if length is None or start + length > dur: length = max(1, dur - start)
        g = str(int(round(fps)))
        out = os.path.join(OUT, name + ".mp4")
        cmd = ["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-ss", str(start), "-i", path, "-t", str(length),
               "-vf", "scale=1280:-2:flags=lanczos,fps=%s,format=yuv420p" % g,
               "-c:v", "libx264", "-preset", "slow", "-crf", "23", "-profile:v", "high", "-level", "4.0",
               "-maxrate", "2500k", "-bufsize", "5000k", "-g", g, "-keyint_min", g, "-sc_threshold", "0",
               "-movflags", "+faststart"]
        cmd += (["-c:a", "aac", "-b:a", "128k", "-ac", "2"] if has_audio else ["-an"])
        run(cmd + [out])
        # póster: la miniatura de YouTube si existe (la diseñaron para eso); si no, un cuadro del corte
        poster = os.path.join(POS, name + ".jpg")
        thumb = os.path.splitext(path)[0] + ".jpg" if src.startswith("yt:") else None
        if thumb and os.path.exists(thumb):
            run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-i", thumb, "-vf", "scale=1280:-2", "-q:v", "4", poster])
        else:
            run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-ss", str(pt or 2), "-i", out, "-frames:v", "1",
                 "-vf", "scale=1280:-2", "-q:v", "4", poster])
        report.append((name, start, round(length, 1), round(os.path.getsize(out) / 1048576, 1)))
    print("\ncorte | inicio (s) | duración (s) | MB")
    for r in report: print(" | ".join(map(str, r)))
    with open(os.path.join(OUT, "cortes.json"), "w", encoding="utf8") as f:
        json.dump([{"id": r[0], "inicio": r[1], "dur": r[2], "mb": r[3]} for r in report], f, ensure_ascii=False, indent=1)


if __name__ == "__main__":
    step = (sys.argv[1:] or ["todo"])[0]
    if step in ("bajar", "todo"): bajar()
    if step in ("cortar", "todo"): cortar()
