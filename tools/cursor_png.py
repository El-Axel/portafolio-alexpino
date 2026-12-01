"""
Cursores en PNG (32×32 y 64×64 para pantallas @2x) a partir del isotipo.
Windows corta los cursores SVG que pasan de 32 px de dispositivo; en PNG de 32×32,
con margen, se ve entero. Uso: python tools/cursor_png.py
"""
import math, re
from PIL import Image, ImageDraw

D = ("M117 384 Q106 384 111 374 L246 104 Q262 72 278 104 L331 230 C368 244 389 288 387 322 C385 362 357 389 319 389 "
     "C288 389 263 373 257 352 C254 340 262 333 271 341 C283 351 300 355 317 351 C337 345 345 323 341 300 "
     "C337 276 323 259 304 259 C279 259 259 285 247 318 C239 340 233 362 227 375 C200 383 150 384 117 384 Z")


def flatten(d, n=24):
    tok = re.findall(r"[MLQCZ]|-?\d+(?:\.\d+)?", d)
    pts, i, cur, cmd = [], 0, (0, 0), None
    while i < len(tok):
        t = tok[i]
        if t in "MLQCZ": cmd = t; i += 1
        if cmd == "Z": break
        if cmd in "ML":
            cur = (float(tok[i]), float(tok[i + 1])); i += 2; pts.append(cur)
        elif cmd == "Q":
            c, e = (float(tok[i]), float(tok[i + 1])), (float(tok[i + 2]), float(tok[i + 3])); i += 4
            for k in range(1, n + 1):
                s = k / n; pts.append(((1-s)**2*cur[0]+2*(1-s)*s*c[0]+s*s*e[0], (1-s)**2*cur[1]+2*(1-s)*s*c[1]+s*s*e[1]))
            cur = e
        elif cmd == "C":
            a, b, e = (float(tok[i]), float(tok[i+1])), (float(tok[i+2]), float(tok[i+3])), (float(tok[i+4]), float(tok[i+5])); i += 6
            for k in range(1, n + 1):
                s = k / n; m = 1 - s
                pts.append((m**3*cur[0]+3*m*m*s*a[0]+3*m*s*s*b[0]+s**3*e[0], m**3*cur[1]+3*m*m*s*a[1]+3*m*s*s*b[1]+s**3*e[1]))
            cur = e
    return pts


def render(size, fill, out):
    ss = 8; S = size * ss
    a = math.radians(-32); cx, cy = 262, 90
    pts = [(cx + (x-cx)*math.cos(a) - (y-cy)*math.sin(a), cy + (x-cx)*math.sin(a) + (y-cy)*math.cos(a)) for x, y in flatten(D)]
    minx = min(p[0] for p in pts); miny = min(p[1] for p in pts); maxy = max(p[1] for p in pts)
    stroke = 14
    k = (S * 27 / 32) / (maxy - miny + stroke)          # alto del dibujo: 27 px de 32
    off = S * 2 / 32 + stroke / 2 * k                     # 2 px de margen
    P = [((x - minx) * k + off, (y - miny) * k + off) for x, y in pts]
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0)); dr = ImageDraw.Draw(im)
    dr.polygon(P, fill=fill)
    dr.line(P + [P[0]], fill=(11, 19, 21, 255), width=max(1, round(stroke * k)), joint="curve")
    dr.polygon(P, fill=fill)                              # el borde va por fuera (como paint-order: stroke)
    # vuelve a dibujar el borde solo hacia afuera: relleno encima de la mitad interior
    im = im.resize((size, size), Image.LANCZOS); im.save(out)
    tip = min(P, key=lambda p: p[1])
    return round(tip[0] / ss), round(tip[1] / ss)


if __name__ == "__main__":
    for name, col in (("cursor", (244, 241, 234, 255)), ("cursor-hover", (242, 197, 114, 255))):
        h1 = render(32, col, "assets/img/%s.png" % name)
        print(name, "punta (hotspot) en", h1)
