"""Tráiler de «El set» (montaje.mp4). Uso, desde la raíz del repo:  python3 tools/trailer/build.py
Corta planos reales de assets/video/ (monitor-reel.mp4 y montaje.mp4), los une con fundidos a negro y gradúa.
Escribe assets/set/montaje.mp4. Si cambias duraciones, actualiza BEATS/SHOTS/TITLES/VID en js/set.js con lo que imprime."""
import subprocess, os, json, tempfile, shutil
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),"..",".."))
R=ROOT+"/assets/video/"
WORK=tempfile.mkdtemp(); os.chdir(WORK)
M=R+"monitor-reel.mp4"; V=R+"montaje.mp4"
FPS=25
def sh(cmd): 
    r=subprocess.run(cmd,shell=True,capture_output=True,text=True)
    if r.returncode: print(r.stderr[-1500:]); raise SystemExit(1)
BASE="scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,setsar=1"
def clip(name,src,ss,d,slow=1.0):
    vf=BASE
    if slow!=1.0: vf+=f",setpts={slow}*PTS,minterpolate=fps={FPS}:mi_mode=blend"
    else: vf+=f",fps={FPS}"
    sh(f'ffmpeg -v error -y -ss {ss} -t {d} -i "{src}" -vf "{vf}" -an -c:v libx264 -preset veryfast -crf 14 -pix_fmt yuv420p {name}.mp4')
def dur(f):
    return float(subprocess.check_output(f'ffprobe -v error -show_entries format=duration -of csv=p=0 {f}',shell=True))
def xf(out,a,b,t=.3):
    da=dur(a)
    sh(f'ffmpeg -v error -y -i {a} -i {b} -filter_complex "[0][1]xfade=transition=fade:duration={t}:offset={da-t:.3f},format=yuv420p" -c:v libx264 -preset veryfast -crf 14 {out}.mp4')
def dip(out,a,i=.4,o=.4):
    d=dur(a)
    sh(f'ffmpeg -v error -y -i {a} -vf "fade=t=in:st=0:d={i},fade=t=out:st={d-o:.3f}:d={o}" -c:v libx264 -preset veryfast -crf 14 -pix_fmt yuv420p {out}.mp4')
# Reparto (dic. 2026, pedido de Alex): Telecafé tenía demasiado protagonismo (abría y cerraba).
# Ahora abren Nos fui, el Pregón y los videoclips de Apóstol; Telecafé queda como un plano corto en el beat 4.
# Las duraciones de cada beat son las mismas de antes, así BEATS/TITLES de js/set.js no cambian.
NF=R+"nosfui-avance.mp4"; PG=R+"cortes/pregon-trailer.mp4"; AC=R+"cortes/clip-amor-de-calle.mp4"; OA=R+"cortes/clip-otro-amanecer.mp4"
# beat 1 (2.76 s) Nos fui: el set del magazine + el jeep
clip("c1a",NF,.4,1.53); clip("c1b",NF,22.0,1.53)
xf("b1x","c1a.mp4","c1b.mp4"); dip("b1","b1x.mp4")
# beat 2 (3.36 s) Pregón: pasillo de la plaza + el vendedor de bananos
clip("c2a",PG,14.22,1.6); clip("c2b",PG,38.2,2.02)
xf("b2x","c2a.mp4","c2b.mp4"); dip("b2","b2x.mp4")
# beat 3 (3.2 s) Apóstol: Amor de calle (algodón frente al mural) + Otro amanecer
clip("c3a",AC,11.35,1.6); clip("c3b",OA,4.8,1.86)
xf("b3x","c3a.mp4","c3b.mp4"); dip("b3","b3x.mp4")
# beat 4 (4.52 s) Austin + La Cepa + Telecafé (silueta), corto
clip("c4a",M,8.0,1.6); clip("c4b",M,12.0,1.6); clip("c4c",M,0,1.28,1.565)
xf("b4y","c4a.mp4","c4b.mp4"); xf("b4x","b4y.mp4","c4c.mp4"); dip("b4","b4x.mp4")
# beat 5 (4.2 s) Amor de calle: la pareja camina, destello y abrazo (el título ¿Quién soy? va encima), cierra a negro lento
clip("c5",AC,13.9,4.16); dip("b5","c5.mp4",.5,.9)
# negros
sh(f'ffmpeg -v error -y -f lavfi -i color=c=black:s=1280x720:r={FPS}:d=1.8 -c:v libx264 -preset veryfast -pix_fmt yuv420p k18.mp4')
sh(f'ffmpeg -v error -y -f lavfi -i color=c=black:s=1280x720:r={FPS}:d=1.6 -c:v libx264 -preset veryfast -pix_fmt yuv420p k16.mp4')
order=["k18","b1","k16","b2","k16","b3","k16","b4","b5"]
open("list.txt","w").write("".join(f"file '{o}.mp4'\n" for o in order))
t=0; marks=[]
for o in order:
    d=dur(o+".mp4"); marks.append((o,round(t,2),round(t+d,2))); t+=d
print(json.dumps(marks)); print("total",round(t,2))
# concat + grade final
grade="eq=contrast=1.07:saturation=1.06:gamma=0.98,colorbalance=rs=-.035:bs=.05:rm=-.01:bm=.03:rh=.035:bh=-.035,vignette=PI/5.5"
sh(f'ffmpeg -v error -y -f concat -safe 0 -i list.txt -vf "{grade}" -an -c:v libx264 -preset veryfast -crf 24 -maxrate 3500k -bufsize 7000k -pix_fmt yuv420p -movflags +faststart montaje.mp4')
shutil.copy("montaje.mp4",ROOT+"/assets/set/montaje.mp4"); print("size",os.path.getsize("montaje.mp4"))
