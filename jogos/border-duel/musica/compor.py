# Compõe as músicas arcade do Rebote (timbre de chip: pulsos, triângulo e ruído). O jogo não carrega este arquivo.
# Uso: python3 compor.py PASTA  -> gera um .f32 por camada, 32 kHz mono.
import sys, numpy as np
from scipy.signal import resample_poly, butter, sosfilt
R=32000; OS=3; F=R*OS
# Notas em graus da escala (0 = tônica, 7 = oitava) seguidas da duração em semicolcheias. r = pausa.
# Forma: A1 A2 B1 A2, 16 compassos. Acordes como graus, um por compasso.
MIN=[0,2,3,5,7,8,10]; HAR=[0,2,3,5,7,8,11]; DOR=[0,2,3,5,7,9,10]; PHR=[0,1,3,5,7,8,10]
T={
'menu':(138,57,MIN,'0 5 2 6|0 5 6 0|5 6 4 0',
 '4:3 7:3 9:2 8:4 7:4|5:3 7:3 9:2 9:4 10:4|11:6 9:2 9:4 11:4|10:6 8:2 8:4 r:4',
 '4:3 7:3 9:2 8:4 7:4|5:3 7:3 9:2 12:4 9:4|10:3 8:3 10:2 12:4 10:4|11:4 9:2 8:2 7:6 r:2',
 '9:4 9:2 7:2 9:4 12:4|10:4 10:2 8:2 10:4 13:4|11:3 8:3 11:2 13:4 11:4|14:6 11:2 11:4 r:4','gallop'),
'a0':(150,52,MIN,'0 0 5 6|0 0 5 6|3 0 5 6',
 '7:2 7:1 r:1 7:2 9:2 r:2 8:2 7:2 4:2|7:2 7:1 r:1 7:2 9:2 r:2 10:2 9:2 8:2|9:4 7:2 9:2 12:4 11:2 9:2|10:6 8:2 6:4 8:4',
 '7:2 7:1 r:1 7:2 9:2 r:2 8:2 7:2 4:2|7:2 7:1 r:1 7:2 11:2 r:2 10:2 9:2 7:2|9:3 9:3 12:2 11:4 9:4|10:2 10:2 11:2 13:2 13:6 r:2',
 '10:4 7:2 10:2 12:6 10:2|11:4 9:2 11:2 14:6 r:2|12:4 9:2 12:2 14:4 12:4|13:3 13:3 10:2 8:4 10:4','drive'),
'a1':(156,50,HAR,'0 0 3 4|0 0 3 4|5 3 4 4',
 '7:1 r:1 7:1 r:1 9:2 7:2 11:4 9:4|7:1 r:1 7:1 r:1 9:2 7:2 13:4 11:4|10:3 12:3 10:2 9:4 7:4|8:3 11:3 8:2 6:4 4:4',
 '7:1 r:1 7:1 r:1 9:2 7:2 11:4 9:4|7:1 r:1 7:1 r:1 9:2 11:2 14:4 11:4|10:2 12:2 14:2 12:2 10:4 12:4|11:2 11:2 13:2 11:2 11:6 r:2',
 '12:4 9:4 12:2 11:2 9:4|10:4 7:4 10:2 9:2 7:4|8:2 11:2 13:2 11:2 8:2 11:2 13:2 11:2|15:4 13:4 11:6 r:2','stomp'),
'a2':(142,54,MIN,'0 2 5 4|0 2 5 6|2 6 5 4',
 '11:3 9:3 7:2 9:6 r:2|11:3 9:3 11:2 13:6 r:2|12:3 9:3 7:2 9:4 12:4|11:6 8:2 8:4 r:4',
 '11:3 9:3 7:2 9:6 r:2|11:3 9:3 11:2 13:6 r:2|14:3 12:3 9:2 12:4 14:4|13:4 10:2 8:2 10:6 r:2',
 '9:2 11:2 13:4 11:4 9:4|8:2 10:2 13:4 10:4 8:4|9:2 12:2 14:4 12:4 9:4|11:4 8:4 11:6 r:2','drive'),
'a3':(148,53,DOR,'0 3 0 3|0 3 5 6|6 3 6 0',
 '7:2 r:1 7:1 9:2 11:2 r:2 9:2 7:4|10:2 r:1 10:1 12:2 10:2 r:2 9:2 7:4|7:2 r:1 7:1 9:2 11:2 r:2 14:2 11:4|10:2 12:2 14:2 12:2 10:6 r:2',
 '7:2 r:1 7:1 9:2 11:2 r:2 9:2 7:4|10:2 r:1 10:1 12:2 10:2 r:2 9:2 7:4|12:3 9:3 12:2 14:4 12:4|13:3 13:3 10:2 13:6 r:2',
 '13:4 10:2 13:2 15:4 13:4|12:4 10:2 12:2 14:4 12:4|13:4 15:4 17:4 15:4|14:4 11:2 9:2 7:6 r:2','funk'),
'a4':(162,55,PHR,'0 1 0 1|0 1 5 4|3 0 1 0',
 '7:2 11:2 9:2 11:2 7:2 11:2 9:2 11:2|8:2 12:2 10:2 12:2 8:2 12:2 10:2 12:2|7:2 11:2 14:2 11:2 9:4 7:4|8:6 10:2 12:4 r:4',
 '7:2 11:2 9:2 11:2 7:2 11:2 9:2 11:2|8:2 12:2 10:2 12:2 8:2 12:2 15:2 12:2|14:3 12:3 9:2 12:4 14:4|11:4 13:4 11:6 r:2',
 '10:4 12:2 14:2 12:4 10:4|9:4 11:2 14:2 11:4 9:4|8:4 10:2 12:2 15:4 12:4|14:4 11:4 14:6 r:2','drive'),
'boss':(168,48,HAR,'0 0 5 4|0 0 3 4|5 6 0 4',
 '7:2 7:1 7:1 9:2 7:2 8:2 7:2 6:2 4:2|7:2 7:1 7:1 9:2 11:2 13:2 11:2 9:2 7:2|12:4 9:2 7:2 12:4 14:4|13:4 11:2 8:2 11:4 13:4',
 '7:2 7:1 7:1 9:2 7:2 8:2 7:2 6:2 4:2|7:2 7:1 7:1 9:2 11:2 14:2 13:2 14:2 11:2|12:3 10:3 12:2 14:4 17:4|15:3 13:3 11:2 13:6 r:2',
 '16:4 14:2 12:2 14:4 12:4|15:4 13:2 10:2 13:4 15:4|16:4 14:2 11:2 14:4 16:4|15:2 13:2 11:2 8:2 6:2 8:2 11:4','blast')}
T.update({
'a5':(146,55,DOR,'0 6 3 0|0 6 3 4|2 3 6 0',
 '4:2 7:2 9:2 11:2 9:4 7:4|6:2 8:2 10:2 13:2 10:4 8:4|10:2 7:2 5:2 7:2 10:4 12:4|11:6 9:2 7:6 r:2',
 '4:2 7:2 9:2 11:2 9:4 7:4|6:2 8:2 10:2 13:2 10:4 8:4|10:2 12:2 14:2 12:2 10:4 12:4|13:4 11:4 8:4 11:4',
 '13:6 11:2 9:4 11:4|10:6 9:2 7:4 10:4|13:4 15:4 17:4 15:4|14:6 11:2 9:6 r:2','gallop'),
'a6':(152,49,HAR,'0 5 3 4|0 5 3 4|5 2 3 4',
 '7:2 r:2 7:2 9:2 11:3 9:3 7:2|12:2 r:2 12:2 11:2 9:3 7:3 5:2|10:3 9:3 7:2 10:4 12:4|11:2 13:2 11:2 8:2 6:4 r:4',
 '7:2 r:2 7:2 9:2 11:3 9:3 7:2|12:2 r:2 12:2 14:2 16:3 14:3 12:2|17:3 14:3 12:2 10:4 12:4|13:3 11:3 8:2 11:6 r:2',
 '16:4 14:2 12:2 14:4 12:4|13:4 11:2 9:2 11:4 13:4|14:3 12:3 10:2 12:4 14:4|15:4 13:4 11:6 r:2','stomp'),
'a7':(158,51,MIN,'0 3 6 2|0 3 6 0|5 6 0 0',
 '9:3 11:3 9:2 7:4 9:4|10:3 12:3 10:2 7:4 10:4|8:3 10:3 13:2 10:4 8:4|9:4 11:2 9:2 6:4 r:4',
 '9:3 11:3 9:2 7:4 11:4|10:3 12:3 14:2 12:4 10:4|13:3 10:3 8:2 10:4 13:4|14:4 11:4 14:6 r:2',
 '12:2 14:2 16:4 14:4 12:4|13:2 15:2 17:4 15:4 13:4|14:2 16:2 18:4 16:4 14:4|11:2 9:2 7:2 9:2 7:6 r:2','drive'),
'boss2':(174,45,PHR,'0 1 0 6|0 1 5 4|3 1 5 4',
 '7:1 7:1 9:2 7:2 11:2 9:2 7:2 8:2 7:2|8:1 8:1 10:2 8:2 12:2 10:2 8:2 10:2 8:2|14:3 11:3 9:2 11:4 14:4|13:3 10:3 8:2 10:4 13:4',
 '7:1 7:1 9:2 7:2 11:2 9:2 7:2 8:2 7:2|8:1 8:1 10:2 8:2 12:2 10:2 12:2 15:2 12:2|16:3 14:3 12:2 14:4 16:4|18:3 15:3 13:2 11:6 r:2',
 '17:4 14:2 12:2 14:4 17:4|15:4 12:2 10:2 12:4 15:4|16:2 14:2 12:2 14:2 16:2 19:2 16:2 14:2|18:4 15:4 18:6 r:2','blast'),
'historia':(96,57,MIN,'0 5 2 6|0 5 6 0|5 6 2 4',
 '7:8 9:4 8:4|7:6 5:2 7:8|9:8 11:4 9:4|8:12 r:4',
 '7:8 9:4 11:4|12:6 11:2 9:8|10:6 8:2 10:4 13:4|11:12 r:4',
 '12:8 14:4 12:4|13:8 10:8|11:6 9:2 11:8|11:4 8:4 8:6 r:2','funk')})
SOLO=('menu','historia')
hz=lambda n:440*2**((n-69)/12)
def deg(sc,d): return sc[d%7]+12*(d//7)
def pulse(ph,duty): return np.where(ph%1<duty,1.,-1.)-(2*duty-1)
def tri(ph): return np.round((4*np.abs(ph%1-.5)-1)*7.5)/7.5
rng=np.random.default_rng(5); NZ=rng.uniform(-1,1,F*2)
def put(buf,t,s):
    # O que passa do fim volta ao começo: o laço fica perfeito.
    i=int(t*F); n=min(len(s),len(buf)); idx=(i+np.arange(n))%len(buf); buf[idx]+=s[:n]
def env(n,a,d,s,rel):
    t=np.arange(n)/F; L=n/F
    return np.minimum(1,t/a)*(s+(1-s)*np.exp(-t/d))*np.clip((L-t)/rel,0,1)
def tone(f,L,v,kind='p',duty=.5,a=.002,d=.1,s=.55,rel=.02,vib=0,slide=0):
    n=int(L*F); t=np.arange(n)/F; fr=f*np.ones(n)
    if slide: fr=fr*(1+slide*np.exp(-t/.025))
    if vib: fr=fr*(1+vib*np.sin(2*np.pi*6*t)*np.clip((t-.16)/.12,0,1))
    ph=np.cumsum(fr)/F; w=pulse(ph,duty) if kind=='p' else tri(ph)
    return w*env(n,a,d,s,rel)*v
def noise(L,v,hold,d):
    n=int(L*F); t=np.arange(n)/F
    return NZ[(np.arange(n)//hold*7)%len(NZ)]*np.exp(-t/d)*np.clip((L-t)/.004,0,1)*v
def kick(v):
    n=int(.16*F); t=np.arange(n)/F
    return tri(np.cumsum(48+190*np.exp(-t/.022))/F)*np.exp(-t/.07)*v
def snare(v):
    x=noise(.14,v,7,.05); y=tone(190,.07,v*.7,'t',d=.03,s=0); x[:len(y)]+=y; return x
def bars(s):
    return [[(None if a=='r' else int(a),int(b)) for a,b in (x.split(':') for x in q.split())] for q in s.split('|')]
def make(name):
    bpm,root,sc,ch,A1,A2,B1,groove=T[name]; st=15/bpm; L=int(256*st*F)
    c=[list(map(int,x.split())) for x in ch.split('|')]; chords=c[0]+c[1]+c[2]+c[1]
    mel=bars(A1)+bars(A2)+bars(B1)+bars(A2); bed=np.zeros(L); fight=np.zeros(L); hits=ok=0
    lead=drums=bed if name in SOLO else fight
    if name=='historia': drums=np.zeros(L)
    for b in range(16):
        r=chords[b]; tr=[deg(sc,r+k) for k in (0,2,4)]
        low=root-12+tr[0]-(12 if tr[0]>7 else 0); last=b%4==3
        for s in range(16):
            t=(b*16+s)*st
            # Baixo em triângulo, com oitavas saltando.
            if {'gallop':'x.xxx.xxx.xxx.xx','drive':'x.x.x.x.x.x.x.x.','stomp':'x..x..x.x..x..x.','funk':'x..xx.x..x.xx.x.','blast':'x'*16}[groove][s]=='x':
                up={'gallop':s%4==2,'drive':s%4==2,'stomp':s in(6,14),'funk':s in(4,9,14),'blast':s%4==2}[groove]
                f=hz(low+(12 if up else 0))
                put(bed,t,tone(f,st*1.05,.34,'t',s=.8,d=.2)); put(bed,t,tone(f,st*.9,.055,'p',.25,d=.06,s=.2))
            # Acorde arpejado bem rápido, a assinatura dos chips.
            if s%4==0 if groove in('stomp','funk') else s%8 in(0,3,6):
                n=int(st*2.2*F); tt=np.arange(n)/F; seq=np.array([hz(root+12+x) for x in tr])[(tt*50).astype(int)%3]
                put(bed,t,pulse(np.cumsum(seq)/F,.125)*env(n,.002,.09,.25,.02)*.085)
            # Bateria: leve na base, completa na luta.
            if s%2==0: put(bed,t,noise(.03,.05 if s%4 else .035,1,.012))
            if {'gallop':s in(0,6,8),'drive':s%8==0 or s==10,'stomp':s%4==0,'funk':s in(0,3,8,11),'blast':s%4==0 or s in(6,14)}[groove]: put(drums,t,kick(.6))
            if s in(4,12) or last and b%8==7 and s>=12 or groove=='blast' and s==15: put(drums,t,snare(.3))
            if s%4==2: put(drums,t,noise(.07,.09,1,.035))
        if b%8==0: put(drums,b*16*st,noise(.7,.16,2,.22))
        p=0
        for d,l in mel[b]:
            if d is not None:
                n=deg(sc,d); t=(b*16+p)*st; f=hz(root+12+n); v=.17
                put(lead,t,tone(f,l*st*.94,v,'p',.5 if 8<=b<12 else .25,vib=.007 if l>=4 else 0,slide=-.05,d=.16,s=.6))
                put(lead,t+3*st,tone(f,l*st*.8,v*.26,'p',.125,d=.1,s=.35))
                if l>=3:
                    below=[x for x in (y+12*o for y in tr for o in range(-2,4)) if n-10<=x<=n-3]
                    if below: put(lead,t,tone(hz(root+12+max(below)),l*st*.9,.075,'p',.125,d=.12,s=.5))
                if p%8==0: hits+=1; ok+=(n%12) in [x%12 for x in tr]
            p+=l
        assert p==16,(name,b,p)
    out=[]
    for x in (bed,fight):
        x=np.concatenate([x[-F//4:],x,x[:F//2]]); x=resample_poly(x,1,OS)
        x=sosfilt(butter(2,30,'high',fs=R,output='sos'),x); x=sosfilt(butter(2,9500,'low',fs=R,output='sos'),x)
        out.append(x[R//4:R//4+int(256*st*R)+int(.45*R)])
    return out,256*st,ok/hits
if __name__=='__main__':
    for k in T:
        (a,b),L,q=make(k); mixed=a+b; g=.86/np.abs(mixed).max(); n=int(round(L*R))
        (a*g).astype('f4').tofile(f'{sys.argv[1]}/{k}.f32')
        if k not in SOLO: (b*g).astype('f4').tofile(f'{sys.argv[1]}/{k}-luta.f32')
        print(k,f'{L:.2f}s rms {np.sqrt(np.mean((mixed*g)**2)):.3f} notas fortes no acorde {q:.0%} erro na emenda {np.abs((mixed*g)[3000:9000]-(mixed*g)[n+3000:n+9000]).max():.4f}')
