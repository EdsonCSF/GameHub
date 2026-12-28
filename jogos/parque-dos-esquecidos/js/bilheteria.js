'use strict';
// Tela inicial, escolha de herói na plataforma e loja de heróis
function inicio(){
 J.fase='inicio';cam.clearViewOffset();$('#inicio').hidden=false;$('#modos').hidden=true;$('#guiche').hidden=true;$('#menu').hidden=true;$('#cartao').hidden=true;$('#hud').hidden=true;Som.modo='menu';
 $('#apelido').value=dados.nome||'';
 const r=dados.run;
 $('#retomar').hidden=!r;
 $('#retomar').textContent=r?'Continuar • Estação '+r.n:'';
 $('#entrar').classList.toggle('cta',!r);$('#entrar').classList.toggle('sec',!!r);$('#entrar').textContent=r||dados.nome?'Escolher modo':'Entrar no parque';
 $('#passaporte').textContent=dados.nome?'Melhor estação '+(dados.recorde||r?.n||1)+'   ✦   Memórias '+dados.frag.length+'/6   ✦   '+dados.ing+' ingressos':'Seu progresso fica neste navegador';
 $('#apelido').placeholder='Seu apelido';
}
function registrar(){
 const nome=$('#apelido').value.trim();
 if(!nome){$('#apelido').focus();$('#passaporte').textContent='Digite seu apelido para começar';return false}
 dados.nome=nome;salva();$('#apelido').blur();Som.liga();Som.fx('clique');$('#inicio').hidden=true;return true
}
function bilheteria(){
 const R=Math.random,solta=(n,cl,f)=>{for(let i=0;i<n;i++){const a=document.createElement('i');a.className=cl;a.style.cssText=f(i);$('#vaga').append(a)}};
 solta(leve?14:26,'vaga',()=>`left:${R()*99}%;top:${35+R()*62}%;animation-delay:-${R()*8}s;animation-duration:${3+R()*6}s`);
 solta(leve?9:16,'folha',i=>`left:${-10+R()*105}%;--c:${['#c8642a','#a03a2a','#d99a3a','#7a4a2a'][i%4]};--s:${8+R()*9}px;animation-delay:-${R()*14}s;animation-duration:${8+R()*8}s`);
 // lâmpadas acesas sobre os varais da pintura
 solta(16,'lampada',i=>`left:${3+i*6.3}%;top:${7+Math.sin(i*.8)*4+(i%2)*2}%;animation-delay:-${R()*5}s;--c:${i%3?'#ffc86a':'#ff7a5a'}`);
 const cena=$('#inicio');cena.addEventListener('pointermove',e=>{cena.style.setProperty('--mx',(e.clientX/innerWidth-.5).toFixed(3));cena.style.setProperty('--my',(e.clientY/innerHeight-.5).toFixed(3))});
 $('#passe').onsubmit=e=>{e.preventDefault();if(!registrar())return;modos()};
 $('#retomar').onclick=()=>{if(dados.run&&registrar()){J.modo='exp';menu(true)}};
 $('#voltar').onclick=()=>{Som.fx('clique');limpa();J.M=null;modos()};
 const mudar=delta=>{Som.fx('clique');escolhe(HEROIS[(HEROIS.indexOf(J.heroi)+delta+HEROIS.length)%HEROIS.length])};
 $('#anterior').onclick=()=>mudar(-1);
 $('#proximo').onclick=()=>mudar(1);
 const area=$('#palco');let x;
 area.onpointerdown=e=>{x=e.clientX;area.setPointerCapture(e.pointerId)};
 area.onpointermove=e=>{if(area.hasPointerCapture(e.pointerId)){J.giro+=(e.clientX-x)*.015;x=e.clientX}};
 $('#b-ver').onclick=()=>{Som.liga();demonstra()};
 $('#b-meia').onclick=()=>{Som.liga();if(J.fase==='menu'&&!(J.demo>0))vesteNoite(!J.vista)};
 $('#b-jogar').onclick=()=>{
  if(!livre(J.heroi)){
   const p=FICHA[J.heroi].preco;Som.liga();
   if(dados.ing<p){Som.fx('erro');const b=$('#b-jogar');b.classList.remove('nega');void b.offsetWidth;b.classList.add('nega');return}
   dados.ing-=p;dados.livres.push(J.heroi);salva();Som.fx('compra');escolhe(J.heroi);demonstra();return
  }
  if(J.retomar&&dados.run){
   J.run=JSON.parse(JSON.stringify(dados.run));J.run.h=J.heroi;
   Som.liga();Som.fx('clique');return estacao()
  }
  if(!dados.run||J.modo!=='exp')return iniciarViagem();
  cartao('<div class="cx"><h2>Nova aventura?</h2><p>Você vai substituir a viagem de '+FICHA[dados.run.h].nome+' na estação '+dados.run.n+'. As memórias, os ingressos e o recorde continuam salvos.</p><div class="linha"><button class="sec">Voltar</button><button class="cta">Começar de novo</button></div></div>',c=>{
   c.querySelector('.sec').onclick=()=>c.hidden=true;c.querySelector('.cta').onclick=iniciarViagem
  })
 }
 function iniciarViagem(){Som.liga();Som.fx('clique');novo()}
 inicio()
}
// mostra a versão da meia-noite do herói escolhido
function vesteNoite(v){
 J.vista=v;const b=$('#b-meia');b.setAttribute('aria-pressed',v);const r=J.elenco&&J.elenco[HEROIS.indexOf(J.heroi)];if(!r)return;
 r.veste(J.heroi+(v?'-noite':''));if(v){const c=NOITE[J.heroi].c;Som.fx('fantasma');domoFx(0,1,PALCO,2.6,c,.8);Par.nuvem(26,0,1.1,PALCO,3.6,[c,'#2a0a48'],{r:.22,r1:.04,v:1,at:1.4,ad:.6})}else Som.fx('mariposa');
}
function verHeroi(){
 if(J.vista){J.vista=false;$('#b-meia').setAttribute('aria-pressed',false);for(const r of J.elenco||[])if(r.k.endsWith('-noite'))r.veste(r.k.slice(0,-6))}
 J.giro=0;J.troca=1;P.rebob=null;P.jato=P.escudo=0;P.invis=P.turbo=false;
 const f=FICHA[J.heroi],ok=livre(J.heroi);
 $('#jogador').innerHTML=ic('ingresso')+'<b>'+dados.ing+'</b>';const n=document.createElement('span');n.textContent=dados.nome+(J.modo==='noite'?' • Noite '+Noite.proxima():J.retomar?' • Estação '+dados.run.n:'');$('#jogador').prepend(n);
 const b=$('#b-jogar');b.classList.toggle('falta',!ok&&dados.ing<f.preco);
 b.innerHTML=ok?(J.modo==='noite'?'Vigiar com ':J.retomar?'Continuar com ':'Embarcar com ')+f.nome:dados.ing<f.preco?ic('ingresso')+' Faltam '+(f.preco-dados.ing)+' ingressos':ic('ingresso')+' Liberar por '+f.preco;
 const r=J.elenco&&J.elenco[HEROIS.indexOf(J.heroi)];if(r&&J.M){if(J.disco)descartar(J.disco);J.disco=discoFx(f.cor,3);J.disco.position.set(0,.19,PALCO);J.disco.scale.setScalar(1.7);J.M.raiz.add(J.disco);Par.nuvem(22,0,1.1,PALCO,3.2,[f.cor,'#fff0c0'],{f:3,r:.15,v:1,sobe:.6,at:1})}
}
const PALCO=ZE-4.2;
// a turma espera o trem na plataforma; quem ainda está trancado aparece só em silhueta
function prepararVitrine(){
 J.tema='praca';J.meia=false;J.rel=0;J.demo=0;J.M=new Mapa(cena,'praca',12,true);J.M.fechar([{x:0,z:0}]);J.M.zonas[0].value=1;sombraLocal(J.M);J.disco=null;
 const b=new Build();b.cyl('#6a4a44',1.7,1.85,.16,0,.08,0,{s:32});b.tor(OURO,1.72,.045,0,.16,0,{rx:Math.PI/2,s:40});for(let i=0;i<20;i++){const a=i/20*TAU;b.sph('#ffd27a',.05,.05,.05,Math.sin(a)*1.78,.1,Math.cos(a)*1.78,{luz:1,s:6});b.luz(Math.sin(a)*1.8,.12,Math.cos(a)*1.8,'#ffc060',.9)}
 const g=new THREE.Group();for(const m of b.malhas(J.M.mat,material({BRILHO:1}),{value:1}))g.add(m);g.position.set(0,0,PALCO);J.M.raiz.add(g);
 J.elenco=HEROIS.map((k,i)=>{const r=rig(() => new Boneco(k, { sombra: .5 }));r.h=k;r.x0=(i-4.5)*1.28;r.ph=i*1.7;return r});noite(0);
}
function demonstra(){
 if(J.fase!=='menu'||J.demo>0)return;if(J.vista)vesteNoite(false);const k=J.heroi,f=FICHA[k];J.demo=2.6;J.poseT=1.4;
 Object.assign(P,{x:0,y:.16,z:PALCO,vx:0,vz:0,inv:0,hist:Array.from({length:16},(_,i)=>[Math.sin(i*.42)*2.1,.0,PALCO-1.6+Math.cos(i*.42)*1.3]).concat([[0,.16,PALCO]]),f,esc:null,rebob:null,rig:null});
 J.run={h:k,n:1,up:{},vida:3,max:3,itens:[],ing:0};const y=camYaw;camYaw=Math.PI*.82;P.demo=1;
 Poder[k]();faixa(k,f.poder,f.cor);Som.fx('impacto');camYaw=y
}
function vitrine(dt){
 const s=HEROIS.indexOf(J.heroi);J.troca=Math.max(0,(J.troca||0)-dt*2.6);
 for(const [i,a] of J.elenco.entries()){
  const sel=i===s,d=Math.abs(i-s);a.root.visible=sel||!leve||d<3;if(!a.root.visible)continue;
  const ok=livre(a.h),e=1-J.troca;
  if(sel){
   const pulo=Math.sin(Math.min(1,e)*Math.PI)*.5;
   if(P.rebob&&J.demo>0){rebobina(dt,a);a.root.position.set(P.x,P.y,P.z);a.root.rotation.y=P.yaw}
   else{a.root.position.set(0,.16+pulo,PALCO);a.root.rotation.y=Math.PI+.34+J.giro+Math.sin(J.t*.85)*.12+J.troca*2.4;a.anima(dt,{pose:POSES[a.h],ar:pulo>.2})}
   a.tint.value.setScalar(ok?(P.invis&&J.demo>0?.5:1):.34)
  }else{
   a.root.position.set(a.x0+(i>s?.2:-.2),.3,ZE+1.2+(i%2)*.55);a.root.rotation.y=Math.PI-a.x0*.09+Math.sin(J.t*.5+a.ph)*.25;a.anima(leve?dt*.5:dt,{pose:Math.sin(J.t*.35+a.ph)>.2?POSES[a.h]:null});a.tint.value.setScalar(ok?.62:.045)
  }
 }
 if(J.demo>0){J.demo-=dt;const y=camYaw;camYaw=Math.PI*.82;poderPasso(dt);camYaw=y;if(J.demo<=0){P.jato=P.escudo=0;P.invis=P.turbo=false;P.doce=0;P.poder=0;J.run=null;P.rebob=null;for(const e of J.fx)e.t=Math.max(e.t,e.d-.3)}}
 if(J.disco)J.disco.u.t.value+=dt;
 const alto=({mel:.04,zaza:.05,eco:.32,luna:.1}[J.heroi]||0)+(J.elenco[s].tam-1)*1.7,y=.98+alto*.5,dist=4.3+alto,k=innerWidth*.235;
 cam.fov=44;cam.position.set(0,y+.18,PALCO-dist);cam.lookAt(0,y,PALCO);cam.setViewOffset(innerWidth,innerHeight,k,-innerHeight*.01,innerWidth,innerHeight);
 U.uFP.value.set(.8,3.4,PALCO-3.4);U.uFD.value.set(-.15,-.55,.8).normalize();U.uFC.value.set(1,.86,.7);J.M.luzes(0,PALCO+1);J.M.lampTrem.p.z=ZE+2;
 J.vt=(J.vt||0)-dt;if(J.vt<0){J.vt=.22;Par.solta(-7+Math.random()*11,3+Math.random()*3,ZE-6+Math.random()*7,.6,-.6,.1,['#c8642a','#d99a3a','#a03a2a'][Math.random()*3|0],{f:1,r:.08,v:5,ad:0,on:.8,gi:3});Par.solta(-5+Math.random()*9,.3,ZE+3.4,.2,.35,-.3,'#c8c0d0',{r:.5,r1:1.7,v:3.4,a:.09,ad:0,ent:.3});Par.solta((Math.random()-.5)*3,.2,PALCO+(Math.random()-.5)*3,0,.6,0,FICHA[J.heroi].cor,{r:.045,v:2.2,on:.3})}
 Clima.trem(dt,J.M.trem,.7)
}
