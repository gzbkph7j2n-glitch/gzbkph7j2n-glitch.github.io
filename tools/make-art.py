from PIL import Image, ImageOps
import base64, json
N=60
def colimg(path,mode):
    im=Image.open(path).convert('RGBA')
    bg=Image.new('RGBA',im.size,(255,255,255,255)); bg.alpha_composite(im); g=bg.convert('RGB')
    w,h=g.size
    if mode=='cover':
        s=min(w,h); return g.crop(((w-s)//2,(h-s)//2,(w-s)//2+s,(h-s)//2+s)).resize((N,N),Image.LANCZOS)
    s=max(w,h); c=Image.new('RGB',(s,s),(255,255,255)); c.paste(g,((s-w)//2,(s-h)//2))
    p=int(s*0.08); c2=Image.new('RGB',(s+2*p,s+2*p),(255,255,255)); c2.paste(c,(p,p)); return c2.resize((N,N),Image.LANCZOS)
def grid(path, mode):
    im=Image.open(path).convert('RGBA')
    bg=Image.new('RGBA',im.size,(255,255,255,255)); bg.alpha_composite(im); g=bg.convert('L')
    if mode=='cover':
        w,h=g.size; s=min(w,h); g=g.crop(((w-s)//2,(h-s)//2,(w-s)//2+s,(h-s)//2+s)).resize((N,N),Image.LANCZOS)
    else:
        w,h=g.size; s=max(w,h); c=Image.new('L',(s,s),255); c.paste(g,((s-w)//2,(s-h)//2)); 
        p=int(s*0.08); c2=Image.new('L',(s+2*p,s+2*p),255); c2.paste(c,(p,p)); g=c2.resize((N,N),Image.LANCZOS)
    g=ImageOps.autocontrast(g,cutoff=2)
    col=colimg(path,mode)
    px=list(g.getdata()); cp=list(col.getdata()); out=bytearray()
    for v,(r,gg,b) in zip(px,cp):
        d=1-v/255
        d=d**(2.3 if mode=="cover" else 1.2)
        out+=bytes([int(d*255),r,gg,b])
    return base64.b64encode(bytes(out)).decode(), g
A={'eye':('assets/sc-leaf/eye.webp','cover'),'eyeht':('assets/sc-leaf/eye-halftone.webp','cover'),
'petalht':('assets/sc-leaf/petal-ht.webp','contain'),'petal':('assets/sc-door/petal-day.webp','contain'),
'moss':('assets/sc-leaf/moss.webp','cover'),'mossd':('assets/sc-leaf/moss-duo.webp','cover'),
'branch':('assets/sc-leaf/branch-ht.webp','contain'),'tree':('assets/sc-door/tree-day.webp','contain'),
'folio':('assets/sc-door/folio-eye.webp','cover'),'pkbr':('assets/desk-pk/br.webp','cover'),'pkfl':('assets/desk-pk/fl.webp','cover'),'pktr':('assets/desk-pk/tr.webp','cover'),'dand':('assets/desk-pk/dand.webp','contain'),'piano':('assets/desk-pk/piano.webp','cover'),'eyed':('assets/sc-leaf/eye-duo.webp','cover')}
D={}
prev=Image.new('L',(N*5*4,N*3*4),255)
from PIL import ImageDraw
dr=ImageDraw.Draw(prev)
for i,(k,(p,m)) in enumerate(A.items()):
    b,g=grid(p,m); D[k]=b
    raw=base64.b64decode(b)
    ox=(i%5)*N*4; oy=(i//5)*N*4
    for y in range(N):
        for x in range(N):
            r=raw[(y*N+x)*4]/255*2
            if r>.15: dr.ellipse((ox+x*4+2-r,oy+y*4+2-r,ox+x*4+2+r,oy+y*4+2+r),fill=30)
prev.save('ht.png')
open('desk-art.js','w').write('window.DESK_ART={N:%d,d:%s};'%(N,json.dumps(D)))
