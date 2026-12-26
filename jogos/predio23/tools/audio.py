# Música inicial e chuva. Síntese própria, em loop exato.
import numpy as np,subprocess,sys
sr=44100;rng=np.random.default_rng(23);o=sys.argv[1]
def grava(x,n,br):
    x=np.atleast_2d(x.T).T.astype(np.float32);p=subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(sr),'-ac',str(x.shape[1]),'-i','-','-b:a',br,f'{o}/{n}'],input=x.tobytes(),check=True)
def filtro(x,f):  # filtro circular por FFT: mantém o loop sem emenda
    X=np.fft.rfft(x,axis=0);q=np.fft.rfftfreq(len(x),1/sr);h=f(q);return np.fft.irfft(X*(h[:,None] if x.ndim>1 else h),len(x),axis=0)
lp=lambda c,k=2:lambda q:1/np.sqrt(1+(q/c)**(2*k))
# ---- música: 72 BPM, 20 compassos ----
bpm=72;b=60/bpm;bar=4*b;NB=20;L=int(round(NB*bar*sr));mix=np.zeros((L,2));rev=np.zeros((L,2))
hz=lambda m:440*2**((m-69)/12)
def poe(s,t,pan=0,v=1,r=0):
    i=(int(t*sr)+np.arange(len(s)))%L;g=np.array([np.cos((pan+1)*np.pi/4),np.sin((pan+1)*np.pi/4)])*v;y=s[:,None]*g
    np.add.at(mix,i,y)
    if r:np.add.at(rev,i,y*r)
def pad(m,d):
    t=np.arange(int(d*sr))/sr;f=hz(m);s=sum(np.sin(2*np.pi*f*(1+e)*t+p)+.28*np.sin(4*np.pi*f*(1+e)*t+p)+.08*np.sin(6*np.pi*f*(1+e)*t) for e,p in((-.0016,0),(.0014,1.7),(0,3.1)))
    return s*np.minimum(1,t/1.3)*np.minimum(1,(d-t)/1.5)*(.9+.1*np.sin(2*np.pi*.23*t))
def piano(m,d=2.6,v=1):
    t=np.arange(int(d*sr))/sr;f=hz(m);s=np.sin(2*np.pi*f*t+.9*v*np.exp(-t*5)*np.sin(2*np.pi*f*2*t))+.12*np.sin(2*np.pi*f*4*t)*np.exp(-t*9)
    return s*np.exp(-t*1.7)*np.minimum(1,t/.006)*np.minimum(1,(d-t)/.2)
def baixo(m,d):
    t=np.arange(int(d*sr))/sr;f=hz(m);return (np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t)+.08*np.sin(6*np.pi*f*t))*np.minimum(1,t/.03)*np.minimum(1,(d-t)/.25)*np.exp(-t*.35)
def bumbo():
    t=np.arange(int(.4*sr))/sr;return np.sin(2*np.pi*(46*t+34*(1-np.exp(-t*28))/28*1.0))*np.exp(-t*11)
def aro():
    t=np.arange(int(.12*sr))/sr;return (np.sin(2*np.pi*820*t)+.6*np.sin(2*np.pi*1210*t))*np.exp(-t*60)
# Am9 · Fmaj7 · Cmaj7 · G6 · Dm9 · Am9 · Fmaj7 · E7sus→E7
AC=[(45,[60,64,67,71]),(41,[60,64,65,69]),(48,[59,64,67,72]),(43,[59,62,64,67]),(50,[60,64,65,69]),(45,[59,60,64,67]),(41,[57,60,64,67]),(40,[59,62,64,68])]
MEL={2:[(0,76,1.5),(1.5,74,.5),(2,71,2)],3:[(0,72,1),(1,69,3)],4:[(0,71,1.5),(1.5,72,.5),(2,67,2)],5:[(.5,69,.5),(1,71,1),(2,74,2)],6:[(0,72,1.5),(1.5,69,.5),(2,65,2)],7:[(0,67,1),(1,64,3)],8:[(0,69,1),(1,72,1),(2,76,2)],9:[(0,74,2),(2,71,2)]}
seq=[0,1]+list(range(8))+list(range(8))+[0,1]
for i,c in enumerate(seq):
    t=i*bar;bx,ns=AC[c]
    for k,n in enumerate(ns):poe(pad(n,bar+1.4),t-.35,(k-1.5)*.42,.05,.55)
    if i>=1:poe(baixo(bx-12 if bx>45 else bx,b*2.7),t,0,.2);poe(baixo((bx-12 if bx>45 else bx)+7,b*.9),t+3*b,0,.11)
    # arpejo delicado, com pequenas variações humanas
    ar=[ns[0],ns[2],ns[3],ns[1]+12,ns[3],ns[2],ns[1]+12,ns[3]]
    if 1<=i<NB-1:
        for k,n in enumerate(ar):
            if (i<3 or i>=NB-3) and k%2:continue
            poe(piano(n,1.9,.5),t+k*b/2+rng.uniform(-.008,.008),.55*np.sin(k*1.9+i),.05*rng.uniform(.8,1.1),.8)
    if 2<=i<NB-2:
        poe(bumbo(),t,0,.26);poe(bumbo(),t+2.5*b,0,.16)
        for q in(1,3):poe(aro(),t+q*b,.2,.035,.9)
    for s,m in((2,1),(10,1.12)):
        if s<=i<s+8 and (i-s+2) in MEL:
            for x,n,d in MEL[i-s+2]:poe(piano(n,d*b+1.6,1),t+x*b,-.12,.115*m,.9)
# reverberação circular suave
n=int(2.6*sr);t=np.arange(n)/sr;ir=np.zeros((L,2));ir[:n]=rng.normal(size=(n,2))*np.exp(-t*2.3)[:,None];ir[:int(.018*sr)]=0
ir=filtro(ir,lp(2600));ir/=np.sqrt((ir**2).sum(0))
wet=np.fft.irfft(np.fft.rfft(rev,axis=0)*np.fft.rfft(ir,axis=0),L,axis=0)
y=filtro(mix+.62*wet,lambda q:lp(7200)(q)*(q/(q+28)));y=np.tanh(y*1.15/np.abs(y).max()*1.0);y*=.62/np.abs(y).max()
# mp3 acrescenta silêncio nas pontas: guarda também em ogg, que emenda exato
grava(y,'inicio.mp3','160k');grava(y,'inicio.ogg','128k');print('música',L/sr,'s rms',20*np.log10(np.sqrt((y**2).mean())))
# ---- chuva: grave e macia, com gotas, sem chiado agudo ----
L=int(16*sr);w=rng.normal(size=L);X=np.fft.rfftfreq(L,1/sr)
c=filtro(w,lambda q:(q/(q+90))/np.sqrt(1+(q/260)**2)/np.sqrt(1+(q/1500)**4));c/=c.std();c*=1+.16*np.sin(2*np.pi*2*np.arange(L)/L)+.1*np.sin(2*np.pi*5*np.arange(L)/L+1)
g=np.zeros(L)
for _ in range(420):
    f=rng.uniform(420,1250);d=rng.uniform(.03,.09);t=np.arange(int(d*sr))/sr;s=np.sin(2*np.pi*(f*t+f*1.6*t*t))*np.exp(-t*55)*np.minimum(1,t/.002);np.add.at(g,(rng.integers(L)+np.arange(len(s)))%L,s*rng.uniform(.1,1)**2)
z=.05*c+.1*filtro(g,lp(2400));z*=.32/np.abs(z).max();grava(z,'chuva.ogg','80k');grava(z,'chuva.mp3','96k')
E=np.abs(np.fft.rfft(z))**2;print('chuva: energia acima de 3 kHz %.2f%%'%(100*E[X>3000].sum()/E.sum()))
