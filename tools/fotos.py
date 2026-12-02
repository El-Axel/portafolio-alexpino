"""
Fotografía de Alex para el apartado «Fotografía» de Audiovisual (dic. 2026).
Saca de la carpeta original una versión grande (1600 px, para el visor) y una miniatura
(640 px, para la grilla), e imprime la lista para js/data.js (D.fotografia).

Uso:  python tools/fotos.py "C:/PERSONAL/UNIVERSIDAD/PROYECTO/Portafolio fotos que he tomado"
Para cambiar la selección, edita ARTISTICA / INSTITUCIONAL (nombres de archivo) y vuelve a correrlo.
"""
import json, os, sys
from PIL import Image, ImageOps

ARTISTICA = ["20260419_161210.jpg", "20260419_161500.jpg", "20260419_163930.jpg", "20260419_170009.jpg",
             "DSC01290.jpg", "DSC01303.jpg", "DSC02050 (1)-2.jpg", "DSC03012.jpg", "DSC03120.jpg",
             "DSC03122.jpg", "DSC03126.jpg", "DSC03166.jpg"]
INSTITUCIONAL = ["DSC03829.jpg", "DSC03861.jpg", "DSC03886.jpg", "DSC03942.jpg", "DSC03971.jpg", "DSC04227.jpg",
                 "DSC04241.jpg", "DSC04274.jpg", "DSC04323.jpg", "DSC04341.jpg", "DSC04358.jpg", "IMG_0272.jpg"]

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "assets", "foto")


def export(src_dir, names, group):
    os.makedirs(os.path.join(OUT, group), exist_ok=True)
    items = []
    for i, n in enumerate(names, 1):
        im = ImageOps.exif_transpose(Image.open(os.path.join(src_dir, n))).convert("RGB")
        base = "%s-%02d" % (group[:4], i)
        big = im.copy(); big.thumbnail((1600, 1600), Image.LANCZOS)
        big.save(os.path.join(OUT, group, base + ".jpg"), quality=80, optimize=True, progressive=True)
        th = im.copy(); th.thumbnail((640, 640), Image.LANCZOS)
        th.save(os.path.join(OUT, group, base + "-m.jpg"), quality=76, optimize=True, progressive=True)
        items.append({"src": "assets/foto/%s/%s.jpg" % (group, base), "m": "assets/foto/%s/%s-m.jpg" % (group, base), "w": th.width, "h": th.height})
    return items


if __name__ == "__main__":
    src = sys.argv[1]
    data = {"artistica": export(src, ARTISTICA, "artistica"), "institucional": export(src, INSTITUCIONAL, "institucional")}
    total = sum(os.path.getsize(os.path.join(r, f)) for r, _, fs in os.walk(OUT) for f in fs)
    print(json.dumps(data, ensure_ascii=False))
    print("peso total: %.1f MB" % (total / 1048576), file=sys.stderr)
