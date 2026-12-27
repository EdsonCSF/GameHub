// Ícones com arte, enquadramento das pinças e cenas de vitória e derrota.
const ico46={}
'cartao0 cartao1 cartao2 pilha spray arquivo kit'.split(' ').forEach((k,i)=>ico46[k]=['itens',i,7,1])
'fumaca pulso isca botas decoy shield hook motor buffer sound stride cell pulse pip2'.split(' ').forEach((k,i)=>ico46[k]=['oficina-itens',i,7,2])
ico46.fog=ico46.fumaca;ico46.boots=ico46.botas
;[...ordem40].forEach((k,i)=>ico46['op'+k]=['aparelhos',i,6,3])
ico46.leitor=['aparelhos-par',3,6,1];ico46.energia=['aparelhos-par',4,6,1];ico46.central=['aparelhos-par',5,6,1]
ico46.elevador=['elevador-porta',0,2,1]
const pega46=k=>k==='pip'?['pip-visuais',visuaisPip45[log.uso?.pip||'']||0,4,1]:ico46[k]
const pasta46={itens:'cenario','oficina-itens':'cenario',aparelhos:'cenario','aparelhos-par':'cenario','elevador-porta':'elevador','pip-visuais':'personagens'}
function desenho46(k,x,y,s){const q=pega46(k);if(!q||!tem45(q[0]))return false;g.save();cel40(q[0],q[1],q[2],q[3],x-s/2,y-s/2,s,s);g.restore();return true}
function html46(k){
 const [n,i,c,l]=pega46(k)
 return '<i class="spr46'+(n==='escada'?' alto46':'')+(n==='pip-visuais'?' px46':'')+'" style="background-image:url(assets/'+pasta46[n]+'/'+n+'.webp);background-size:'+c*100+'% '+l*100+'%;background-position:'+(c>1?i%c*100/(c-1):0)+'% '+(l>1?Math.floor(i/c)*100/(l-1):0)+'%"></i>'
}
const nome46={spray:'spray',cell:'pilha',fog:'fumaca',emp:'pulso',bait:'isca',card:'cartao0',doc:'arquivo',cross:'kit',power:'energia',cam:'central',lift:'elevador',bolt:'energia',radar:'opS'}
list33=function(rows){
 return '<span class="rows33">'+rows.map(([key,nome,desc])=>'<span class="'+(nome46[key]?'com46':'')+'">'+(nome46[key]?html46(nome46[key]):'<svg viewBox="0 0 24 24"><path d="'+glyph33[key]+'"/></svg>')+'<b>'+nome+'</b><span>'+desc+'</span></span>').join('')+'</span>'
}
const padBase46=pad33
pad33=function(x,w,key,name,action,tone='#bcd9fe',count=null,top=false){
 const arte={bait:'isca',cell:'pilha',emp:'pulso',bag:'ac_mochila',swap:'ac_trocar',dica47:'ac_ajuda'}[key]
 if(!arte||top||!tem45(pega46(arte)[0]))return padBase46(x,w,key,name,action,tone,count,top)
 const y=large?456:460,h=524-y,on=typeof action==='string'&&keys[action]
 plate33(x,y,w,h,on?'#285478':'#11223e',on?tone:'#385577');desenho46(arte,x+w/2,y+h/2-9,large?42:38)
 txt(name,x+w/2,y+h-12,Math.min(16,(w-8)/Math.max(1,name.length)*1.55),'#f0f6ff');if(count!=null)txt(String(count),x+w-13,y+14,16,gold)
 zones.push([x,y,w,h,action])
}
// Mochila: figura, nome, efeito e quantidade.
function bandeja46(ids,w){
 ids.forEach((i,j)=>{
  const k=kit30,x=8+j*w,L=w-7,n=[k.spray,k.cells,job.stock,emp][i],cheia=i===1&&k.energy>=k.max,tem=n>0||i===1&&!cheia
  plate33(x,458,L,66,tem&&!cheia?'#132a4c':'#0d182c',tem&&!cheia?'#5b8fc0':'#2a3f5c')
  g.save();if(!tem||cheia)g.globalAlpha=.4;luz40(x+35,491,34,[ '#ff62d0','#5dffa4','#cfe0ff',cyan][i],.35);desenho46(['spray','pilha','fumaca','pulso'][i],x+35,491,56);g.restore()
  const tx=x+68,m=L-76
  txt(['Spray',n||cheia?'Pilha':'Manivela','Fumaça','Pulso'][i],tx,480,Math.min(17,m/5.6),'white','left')
  txt(['Cega câmera',cheia?'Carga cheia':n?'+5 energia':'+3, custa 3 mov.','Esconde 5 s','Paralisa 5 s'][i],tx,503,Math.min(13,m/([11,cheia?11:n?10:16,11,12][i]*.61)),'#aedaee','left')
  disco40(x+L-15,472,10,n?'#a5521a':'#22334d',n?gold:'#4a6484');txt(String(n),x+L-15,472.500,13,'white')
 })
}
// Etiquetas da mesma sala ficam lado a lado, nunca uma sobre a outra.
let fila46=null
const tagBase46=tag33,roomBase46=room
tag33=function(x,y,...r){fila46&&y===fila46.y&&x===fila46.x?fila46.l.push(r):tagBase46(x,y,...r)}
room=function(i,X,Y){
 fila46={x:X+120,y:Y+16,l:[]};roomBase46(i,X,Y);const {l}=fila46;fila46=null
 const larg=l.map(r=>r[1].length*8.6+36),total=larg.reduce((a,b)=>a+b+6,-6);let u=X+120-total/2
 l.forEach((r,q)=>{tagBase46(u+larg[q]/2,Y+16,...r);u+=larg[q]+6})
}
const lado46=id=>op()&&(id===target()||id===outlet()&&'LVP'.includes(op()))||id===relay||id===terminal
// ---------- Pinças sempre à vista ----------
garra35=function(x,y,sx,sy,fecha,cor,t){
 if(!tem45('garra'))return garraBase45(x,y,sx,sy,fecha,cor,t)
 g.save();g.translate(x,y);g.scale(sx,sy);const sobe=(1-fecha)*16
 cel40('garra',Math.min(5,Math.floor(fecha*5.99)),6,1,-35,-42-sobe,70,70);rect(-8,-6-sobe,16,4,cor);luz40(0,-4-sobe,24,cor,.8*fecha);g.restore()
}
// A câmera recua durante a troca, para as pinças caberem nas bordas do prédio.
const cameraBase46=camera35
const recuo46=()=>slide?1-.13*smooth31(slide.t/.15)*(1-smooth31((slide.t-.86)/.14)):1
camera35=function(){const [u,w,k]=cameraBase46();return [u,w,k*recuo46()]}
function estrutura46(){
 if(!slide)return
 const B=48+136*linhas53
 rect(-90,-30,1140,B+124,'#070b1c')
 for(let x=-78;x<1050;x+=48){rect(x,-30,4,78,'#141d38');rect(x,B,4,90,'#141d38')}
 for(let y=-20;y<B+94;y+=34){rect(-90,y,90,4,'#141d38');rect(960,y,90,4,'#141d38')}
 for(const [x,y,w,h] of [[-14,34,988,14],[-14,B,988,14],[-14,34,14,B-20],[960,34,14,B-20]]){rect(x,y,w,h,'#2f4468');if(w>h){rect(x,y,w,3,'#8fabc8');for(let u=x+8;u<x+w;u+=30)rect(u,y+6,4,4,'#0b1429')}else{rect(x,y,3,h,'#8fabc8');for(let v=y+8;v<y+h;v+=30)rect(x+6,v,4,4,'#0b1429')}}
}
// ---------- Cenas do resultado, com o uniforme em uso ----------
function cena46(venceu){
 const palco=panel.querySelector('.palco41');if(!palco)return
 palco.querySelector('.pixel31')?.remove();const c2=document.createElement('canvas');c2.width=320;c2.height=240;palco.append(c2)
 const q=c2.getContext('2d'),ini=performance.now(),guarda=level>=9?'elite':'guarda',cor=['#ffda55','#43fff9','#ff62d0','#5dffa4','#ffffff']
 const sombra=(x,y,w,a)=>{q.globalAlpha=a;q.beginPath();q.ellipse(x,y,w,w*.17,0,0,7);q.fillStyle='#01030c';q.fill();q.globalAlpha=1}
 const robo=(x,y,s,f)=>{const im=kit40['pip-visuais'];if(!im||!log.tools.pip)return;const a=im.naturalWidth/4;q.save();q.translate(x,y);q.scale(f,1);q.imageSmoothingEnabled=false;q.drawImage(im,(visuaisPip45[log.uso?.pip||'']||0)*a,0,a,im.naturalHeight,-s/2,-s*.96,s,s);q.restore()}
 ;(function pinta(){
  if(!c2.isConnected)return
  const t=quiet?1.2:(performance.now()-ini)/1000;q.clearRect(0,0,320,240)
  if(venceu){
   const chao=207
   if(t<.75){const x=-40+200*smooth31(t/.75);sombra(x,chao,30,.5);sprite31('nico_run',x,chao,t*22,1,3.1,q)}
   else{
    const u=(t-.75)%3.4,n=u<1.5?u%.75:9,alto=n<.6?Math.sin(n/.6*Math.PI)*42:0,vira=Math.floor((t-.75)/3.4)%2?-1:1
    sombra(160,chao,30-alto*.3,.5);robo(66,chao+4-(u>.35&&u<1.9?Math.abs(Math.sin((u-.35)*6))*20:0),44,1)
    if(quiet)sprite31('nico_idle',160,chao,0,1,3.1,q)
    else if(n<.6)sprite31('nico_jump',160,chao-alto,n/.6*11.9,vira,3.1,q);else if(n<.75)sprite31('nico_land',160,chao,(n-.6)/.15*4.9,vira,3.1,q);else sprite31('nico_idle',160,chao,t*6,vira,3.1,q)
    if(!quiet)for(let i=0;i<46;i++){const e=((t-.75)*(.28+i%5*.05)+i*.137)%1,x=(i*73%320)+Math.sin(t*2+i)*9;q.globalAlpha=Math.min(1,(1-e)*3);q.fillStyle=cor[i%5];q.fillRect(x,e*225-8,i%3?5:3,3+3*Math.abs(Math.sin(t*6+i)))}
    q.globalAlpha=1
   }
  }else{
   const chao=214,k=smooth31((t-.35)/.7),gx=350-128*k
   sombra(128,chao,29,.55);sprite31(t<.5?'nico_run':'nico_idle',t<.5?70+116*t:128,chao,t<.5?t*20:t*5,1,2.9,q)
   sombra(gx,chao,29,.55);sprite31(guarda+(k<1&&!quiet?'_run':'_listen'),gx,chao,t*(k<1?20:6),-1,2.9,q)
   if(k===1){q.fillStyle='#ff4a62';q.font='900 34px monospace';q.textAlign='center';q.fillText('!',gx,chao-138-3*Math.abs(Math.sin(t*5)))}
   if(!quiet){q.globalAlpha=.13+.12*Math.sin(t*7);q.fillStyle='#ff2038';q.fillRect(0,0,320,240);q.globalAlpha=1}
  }
  if(!quiet)requestAnimationFrame(pinta)
 })()
}
const fimBase46=finish
finish=function(){fimBase46();cena46(true)}
const pegoBase46=captured
captured=function(...a){pegoBase46(...a);cena46(false)}
// Ícones de ações usados nos botões da fase.
'fixar inverter programar memorizar restaurar ajuda trocar mochila'.split(' ').forEach((k,i)=>ico46['ac_'+k]=['acoes',i,8,1])
pasta46.acoes='cenario'
