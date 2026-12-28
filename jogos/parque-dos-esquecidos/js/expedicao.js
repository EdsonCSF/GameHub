'use strict';
// Oclusão de contato calculada uma vez por estação.
function sombraLocal(m){
  const n=768,p=new Uint8Array(n*n).fill(255),s=n/130;
  for(const c of m.cols){
    if(c.h<.4)continue;
    for(let j=Math.max(0,Math.floor((c.z0+63)*s));j<Math.min(n,(c.z1+67)*s);j++)
      for(let i=Math.max(0,Math.floor((c.x0+63)*s));i<Math.min(n,(c.x1+67)*s);i++){
        const x=(i+.5)/s-65,z=(j+.5)/s-65,d=Math.hypot(x-clamp(x,c.x0,c.x1),z-clamp(z,c.z0,c.z1));
        p[j*n+i]=Math.min(p[j*n+i],255-184*Math.exp(-d*2.1))
      }
  }
  U.tAO.value?.dispose();
  const a=new THREE.DataTexture(p,n,n,THREE.RedFormat);a.minFilter=a.magFilter=THREE.LinearFilter;a.needsUpdate=true;U.tAO.value=a
}
function decorarHeroi(b){
  // Costuras, fivelas e acessórios fixos aos ossos animados
  const C=b.cab.B,B=b.corpo.B;
  if(b.cabE&&b.cabD){
    for(let x of [-.15,.15]){
      C.tor('#ffdaa4',.065,.009,x,.26,-.151);
      for(let j=0;j<6;j++)C.box('#fff3bf',.016,.106,.008,x,.26,-.15,{rz:j*.52});
      C.disc('#231434',.024,.024,x,.26,-.161,{ry:Math.PI})
    }
    for(let x of [-.12,.12])B.rb('#296c67',.15,.13,.05,.018,x,-.13,-.157);
    B.tubo('#733358',[[-.15,.39,-.054],[0,.23,-.17],[.16,.06,-.12]],.024)
  }
  if(b.asaE){
    for(let k of [-1,1])for(let i=0;i<4;i++){
      const x=k*(.035+i*.061),z=-.273+i*i*.009;
      const fios=[[x*.4,.41,-.15],[x,.29,z+.017],[x*.84,.15,z],[x,.055,z+.018],[x+k*.091,.09,z+.062]];
      C.tubo(['#693080','#813896','#9243af','#733588'][i],fios,t=>.012+.077*Math.sin(Math.PI*t));
    }
    B.tubo('#673426',[[-.14,.38,-.09],[-.035,.225,-.22],[.12,.05,-.25],[.25,-.09,-.25]],.019);
    B.rb('#8a3118',.25,.21,.095,.035,.24,-.105,-.263);
    B.rb('#cf5321',.26,.113,.105,.025,.24,-.064,-.27);
    B.tor(OURO,.042,.012,.24,-.086,-.332,{a:4.4,rz:.1});
    for(let k of [1,-1]){
      const A=b[k>0?'asaE':'asaD'].B;
      for(let j=0;j<8;j++){
        const x=(.08+j*.045)*k;
        A.sph(j%2?'#90449f':'#a353a9',.053,.13,.024,x,-.39+j*.032,-.045-j*.01,{rz:.38*k,s:10})
      }
    }
  }
}
function iconeMundo(c,i,y,tam){
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:PIN.icone(i),transparent:true,depthWrite:false}));
 s.scale.setScalar(tam);s.position.y=y;c.g.add(s);return s
}
function criaFusiveis(){
 const m=J.M; J.carga=0; J.alvo=null;J.rotaT=0;J.trilha=[];
 const ger=J.modo!=='exp'?[]:J.coisas.filter(o=>o.t==='ger');
 let antigos=[];
 for(const g of ger){
   const rota=m.rota(0,49,g.fx,g.fz)||[];
   let pos=[0,46],dist=0;
   for(const v of rota){
     const d=Math.hypot(v[0]-pos[0],v[1]-pos[1]);
     if(dist+d>=12+antigos.length*5){const k=clamp((12+antigos.length*5-dist)/d);pos=[lerp(pos[0],v[0],k),lerp(pos[1],v[1],k)];break}
     dist+=d;pos=v
   }
   if(!antigos.length)pos=[.98,41];
   let best=1e9,bx=0,bz=45;
   for(let i=0;i<m.alc.length;i++)if(m.alc[i]){
     const [x,z]=m.pos(i);if(z>46||Math.abs(x)>50||Math.abs(z)>50)continue;
     let score=Math.hypot(pos[0]-x,pos[1]-z);
     if(score>=best||antigos.some(q=>Math.hypot(q.x-x,q.z-z)<8)||ger.some(q=>Math.hypot(q.x-x,q.z-z)<4))continue;
     best=score;bx=x;bz=z
   }
   const c=flutua(bx,bz,'#ffb646',b=>{
     b.cyl('#ffb520',.085,.085,.38,0,0,0,{luz:1});
     for(let k of [-1,1])b.cyl(OURO,.12,.12,.11,0,.22*k,0)
   },{t:'fus',r:1.55,b:1.8});
   iconeMundo(c,'fusivel',1.48,.94);antigos.push(c);
 }
 for(const o of J.coisas)if(o.t==='item')iconeMundo(o,o.k,1.33,.75);
 // Pares de pegadas, alinhados à rota navegável.
 const b=new Build();
 for(const k of [-1,1]){
   b.sph('#ffd372',.072,.01,.125,.095*k,0,.13*k,{s:8});
   for(let j=-1;j<=1;j++)b.sph('#fff0a7',.025,.01,.035,.095*k+j*.046,0,.13*k+.17,{s:6});
 }
 const geo=b.s.geo(),mat=new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.94});
 for(let i=0;i<10;i++){let o=new THREE.Mesh(geo,mat);m.raiz.add(o);J.trilha.push(o)}
 sombraLocal(m);resetInput();P.correT=false;J.relCamera=0;J.mira=0;J.semToque=0;
 const k=J.run.h;
 $('#retrato').style.backgroundImage=`url(img/poderes/${k}.webp?v=1)`;$('#retrato').style.backgroundSize='';
 $('#t-poder').setAttribute('aria-label',P.f.nome+' • '+P.f.poder);
 $('#t-poder').classList.remove('esp','on');$('#t-poder em').textContent='';$('#t-poder').style.setProperty('--cd','0%');
 $('#t-poder').title=P.f.poder+' • Q';$('#rota').hidden=false;
}
function destino(dt){
 if(!J.trilha)return;
 const off=J.modo==='esconde'||P.esc||Mini.ativo||J.pausa||J.ve!==null;
 $('#rota').hidden=!!off||(J.modo==='meia'||J.modo==='cacada')&&!J.alvo;J.rotaT-=dt;
 if(off){J.trilha.forEach(o=>o.visible=false);J.rotaT=0;return}
 if(J.rotaT<=0){
  J.rotaT=.45;
  const NT=J.modo==='noite',CA=J.modo==='cacada',LU=J.modo==='meia'||CA,tipo=NT||J.carga?'ger':'fus',list=NT?Noite.alvos():CA?Cacada.alvos():LU?Lua.alvos():J.fuga?[{x:0,z:54,t:'trem'}]:J.coisas.filter(o=>o.t===tipo&&!o.ok).sort((a,b)=>Math.hypot(a.x-P.x,a.z-P.z)-Math.hypot(b.x-P.x,b.z-P.z)).slice(0,2);
  let best=Infinity,route=[];
  for(let q of list){
    const goal=[q.fx??q.x,q.fz??q.z],path=[[P.x,P.z],...(J.M.rota(P.x,P.z,...goal)||[]),goal];
    let d=0;
    for(let i=1;i<path.length;i++)d+=Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]);
    if(d<best){best=d;route=path;J.alvo=q}
  }
  if(!route.length){if(LU){J.trilha.forEach(o=>o.visible=false);J.prox=J.alvo=null;$('#rota').hidden=true}return}
  let j=1,total=0;
  for(const [i,o] of J.trilha.entries()){
   o.visible=false;
   const n=1+i*1.1;
   while(j<route.length){
    let [x,z]=route[j-1],dx=route[j][0]-x,dz=route[j][1]-z,d=Math.hypot(dx,dz);
    if(total+d<n||!d){total+=d;j++;continue}
    const a=x+dx*(n-total)/d,b=z+dz*(n-total)/d;
    o.position.set(a,J.M.piso(a,b,0)+.035,b);o.rotation.y=Math.atan2(dx,dz);
    o.visible=dados.trilha!==false||!!J.fuga;break
   }
  }
  J.prox=J.trilha[1].visible?J.trilha[1].position:J.alvo;
  $('#rota span').textContent=(NT?Noite.rotulo():CA?'Alvo ':LU?'Vilão ':J.fuga?'Trem ':tipo==='ger'?'Gerador ':'Fusível ')+Math.ceil(best)+' m'
 }
 if(J.prox){
 const a=Math.atan2(J.prox.x-P.x,J.prox.z-P.z);
 $('#rota i').style.transform='rotate('+angDiff(a,camYaw)+'rad)';
 if(J.mira>0){camYaw+=angDiff(camYaw,a)*(1-Math.exp(-dt*11));camPit=damp(camPit,.18,10,dt);J.mira-=dt}
 }
}
function resetInput(){
 for(const key in tec)tec[key]=0;
 joy.x=joy.y=0;joy.id=olhar.id=null;jk.style.transform='';jb.style.left=jb.style.bottom='';
}
function mira(){if(J.fase==='jogo'&&!Mini.ativo&&!J.pausa)J.mira=.55}
function ajustarCamera(dt,corte){
  const M=J.M,g=P.rig&&P.rig.tam||1,h=(P.agacha?1.13:1.48)*(1+(g-1)*.75),
  r=(dados.dist||4.15)*(1+(g-1)*.7)+(P.corre?.33:0),s=Math.sin(camYaw),c=Math.cos(camYaw);
  camAlvo.y=corte?P.y+h:damp(camAlvo.y,P.y+h,P.ch?12:6,dt);
  camAlvo.x=P.x;camAlvo.z=P.z;
  const y=camAlvo.y,side=.95,dx=-s*Math.cos(camPit),dz=-c*Math.cos(camPit),dy=Math.sin(camPit);
  const space=M.raio(P.x,y,P.z,P.x-c*side,y,P.z+s*side,.25,1.1);
  let lat=side*space;
  function alcance(t){
   let x=P.x-c*t,z=P.z+s*t;
   return M.raio(x,y,z,x+dx*r,y+dy*r,z+dz*r,.26,1.1)*r
  }
  let d=alcance(lat),centro=alcance(0);
  if(d<centro-.45)lat*=clamp((d-1)/2);
  J.relCamera=corte?lat:damp(J.relCamera,lat,10,dt);
  lat=Math.min(side*space,J.relCamera);d=Math.min(centro,alcance(lat));
  if(P.esc){lat=0;d=1.8}
  if(dy<0)d=Math.min(d,(y-.35)/-dy);
  d=Math.max(.24,d);
  camD=corte?d:Math.min(d,damp(camD,d,5.6,dt));
  const ax=P.x-c*lat,az=P.z+s*lat;
  J.tremor=Math.max(0,J.tremor-dt*1.6);
  const shake=dados.tremor===false?0:J.tremor**2*.2;
  cam.position.set(ax+dx*camD+shake*Math.sin(J.t*77),y+dy*camD+shake*Math.cos(J.t*63),az+dz*camD);
  cam.lookAt(ax+s*.9,y+.035,az+c*.9);
  const fv=60+(P.corre?4:0)+J.fov*J.fov*16;if(Math.abs(cam.fov-fv)>.05){cam.fov=damp(cam.fov,fv,12,dt||1);cam.updateProjectionMatrix()}
  if(camD<1.26&&!P.esc)P.rig.root.visible=false;
}
function diario(volta){cartao(`<div class="cx"><h2>Diário do parque</h2><p>Memórias encontradas • ${dados.frag.length}/6</p><div class="livro">${MEMORIAS.map((x,i)=>{const tem=dados.frag.includes(i),q=[0,2,1,3,4,5][i];return `<p class="${tem?'':'perdida'}"><i style="background-position:${q%3*50}% ${(q/3|0)*100}%"></i><span><b>0${i+1}</b> ${tem?x:'Fragmento perdido'}</span></p>`}).join('')}</div><div class="linha"><button class="cta">Voltar</button></div></div>`,c=>c.querySelector('button').onclick=()=>{Som.fx('clique');volta?volta():c.hidden=true})}
function iniciarUX(){
 $('#rota').onclick=mira;
 addEventListener('resize',()=>{if(innerHeight>innerWidth&&J.fase==='jogo')pausa(true)});
 tela.addEventListener('wheel',e=>{if(J.fase==='jogo'&&!J.pausa&&!Mini.ativo)dados.dist=clamp((dados.dist||4.15)+Math.sign(e.deltaY)*.32,3.2,6)});

}

