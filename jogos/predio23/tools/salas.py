import numpy as np,json
from PIL import Image
B='/home/claude/zip_ce/assets/';P=['hospital','escritorio','industria','laboratorio','militar','publico','transporte','abandonado']
CW,CH,IW,IH=486,262,480,252
at=[Image.new('RGB',(CW*4,CH*6)) for _ in range(2)];cor=[]
for s,n in enumerate(P):
    im=Image.open(B+f'salas/salas-{n}.png').convert('RGB')
    for k in range(6):
        c=im.crop((k%2*768,round(k//2*341.33),k%2*768+768,round((k//2+1)*341.33)));a=np.asarray(c).astype(float)
        l=a[:,40:728].mean((1,2)); p=np.percentile(a[:,40:728].mean(2),92,axis=1)
        # faixa escura de cima e de baixo: brilho baixo e sem pontos claros
        top=next(i for i in range(0,80) if l[i:i+6].mean()>30 and p[i:i+6].mean()>48)
        # borda do chão: última linha clara
        bot=next(i for i in range(len(l)-1,240,-1) if l[i]>30 and p[i]>78)
        cols=np.where(a[top:bot].mean((0,2))>10)[0];x0,x1=cols[0]+14,cols[-1]-14
        cor.append((n,k,top,bot,int(x0),int(x1)))
        q=c.crop((x0,top,x1,bot)).resize((IW,IH),Image.LANCZOS)
        i=s*6+k;t=at[i//24];X,Y=i%24%4*CW,i%24//4*CH
        t.paste(q.resize((CW,CH)),(X,Y));t.paste(q,(X+3,Y+5))
for i,t in enumerate(at):t.save(f'/home/claude/p23/assets/novas{i+1}.webp',quality=88,method=6)
print(cor)
v=Image.open('/tmp/w/port3.webp').convert('RGBA');w,h=688,304
o=Image.new('RGBA',(w*9,h),(0,0,0,0))
for i in range(3):o.paste(v.crop((i*344,0,i*344+344,152)).resize((w,h),Image.LANCZOS),(i*w,0))
im=Image.open(B+'mapa/portarias-tipos.png').convert('RGBA')
for k in range(6):
    c=im.crop((k%2*768,round(k//2*341.33),k%2*768+768,round((k//2+1)*341.33)));bb=c.getchannel('A').point(lambda z:255*(z>60)).getbbox();c=c.crop(bb).resize((656,h),Image.LANCZOS);o.paste(c,((3+k)*w+16,0))
o.save('/home/claude/p23/assets/mapa/portarias.webp',quality=90,method=6)
for i in (0,1):
    t=at[i].copy();t.thumbnail((1944,1572));t.save(f'/tmp/w/nv{i}.png')
# luminárias: manchas claras e largas na parte de cima
import cv2
T={}
for n in range(48):
    t=at[n//24];X,Y=n%24%4*CW+3,n%24//4*CH+5;a=np.asarray(t.crop((X,Y,X+IW,Y+IH))).astype(int);m=((a.max(2)>225)&(a.sum(2)>470)).astype(np.uint8);m[150:]=0
    m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((3,9),np.uint8));k,lab,st,ce=cv2.connectedComponentsWithStats(m);L=[]
    for i in range(1,k):
        x,y,w,h,ar=st[i]
        if w>=34 and w<=190 and h<=26 and w/h>2.6 and ar>150 and y<120:L.append((ar,x,y,w,h))
    L=sorted(L,reverse=True)[:6]
    if not L:continue
    _,x,y,w,h=L[0];r=a[max(0,y-8):y+h+8,x:x+w].reshape(-1,3);r=r[(r.max(1)>120)&(r.max(1)<235)];c=r.mean(0) if len(r) else np.array([255,220,160]);c=(c/c.max()*255).astype(int)
    T[48+n]=['#%02x%02x%02x'%tuple(c),[[round((x+w/2)/2),round((y+h/2)/2),round(w/4)] for _,x,y,w,h in L]]
json.dump(T,open('/tmp/w/luzes.json','w'));print({k:len(v[1]) for k,v in T.items()})
