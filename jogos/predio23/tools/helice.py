import numpy as np
from PIL import Image,ImageDraw,ImageFilter
im=Image.open('/home/claude/zip_an/assets/cenario/discos.png').convert('RGBA').crop((0,0,256,256))
S=256
a=np.asarray(im).astype(float)
# média das 8 pás: some gota, risco e parafuso isolado, fica o volume
pm=a.copy();pm[...,:3]*=a[...,3:]/255
acc=np.zeros_like(pm)
for k in range(8):
    acc+=np.asarray(Image.fromarray(pm.astype(np.uint8),'RGBA').rotate(k*45,Image.BICUBIC)).astype(float)
acc/=8;al=acc[...,3:]/255
y,x=np.mgrid[0:S,0:S]-127.5;r=np.hypot(x,y)/128;th=np.arctan2(y,x)
lum=(acc[...,:3]/np.maximum(al,.02)).dot([.3,.59,.11])/255
al=np.clip((al[...,0]-.35)/.4,0,1)
# pás com sombra de um lado e luz do outro (torção), anéis da grade
fase=((th/(np.pi/4))+.5)%1
l=.10+.62*fase**1.35*(.5+.5*r)+.22*(lum-.35)
l*=.86+.14*np.cos(r*2*np.pi*13)
cub=r<.27
l=np.where(cub,.38+.35*lum*(1-(r/.27)**4),l);l=np.where((r>.235)&(r<.27),.72,l)
l=np.clip(l,0,1)
pts=[0,.25,.5,.75,1];cor=np.array([[4,24,15],[9,62,34],[22,112,62],[44,170,96],[128,255,176]])
rgb=np.stack([np.interp(l,pts,cor[:,i]) for i in range(3)],-1)
fundo=np.array([5,30,18.])*(1.0-.35*r[...,None])
A=np.where(cub,1,al)[...,None]
o=np.concatenate([(rgb*A+fundo*(1-A)),np.full((S,S,1),255.)],-1)
n=Image.fromarray(o.clip(0,255).astype(np.uint8),'RGBA')
# borrão curto de giro
b=np.zeros((S,S,4))
W=[1,2,3,3,2,1]
for w,g in zip(W,[-7,-4,-1.5,1.5,4,7]):b+=w*np.asarray(n.rotate(g,Image.BICUBIC)).astype(float)
b/=sum(W);m=np.clip((1-r)*128,0,1);b[...,3]=255*m
Image.fromarray(b.astype(np.uint8),'RGBA').resize((192,192),Image.LANCZOS).save('/tmp/w/hel/helice.webp',quality=92)
# prova na sala, em 4x
t=Image.open('/home/claude/p23/assets/alas.webp').convert('RGB');w,h=t.width/4,t.height/6
sala=t.crop((3,int(h)+5,int(w)-3,int(2*h)-5)).resize((960,504),Image.BICUBIC).convert('RGBA');orig=sala.copy()
for (cx,q) in ((74.8,10),(139.1,32),(203,55)):
    d=Image.open('/tmp/w/hel/helice.webp').rotate(q,Image.BICUBIC).resize((int(23.4*8),int(29*8)),Image.LANCZOS);sala.alpha_composite(d,(int(cx*4-d.width/2),int(84.1*4-d.height/2)))
c=Image.new('RGB',(1920,504));c.paste(orig.convert('RGB'),(0,0));c.paste(sala.convert('RGB'),(960,0));c.save('/tmp/w/hel/prova.png')
