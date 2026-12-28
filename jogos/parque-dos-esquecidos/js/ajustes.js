'use strict';
// Ajustes, som e tela cheia. O pedido de tela cheia segue o do Prédio 23:
// pergunta ao abrir, porque o navegador só trava a rotação dentro dela.
let querCheia=false;
const emCheia=()=>!!document.fullscreenElement;
// Instalado, o jogo já abre em tela cheia pelo manifesto e não precisa pedir.
const appCheio=matchMedia('(display-mode: fullscreen)').matches&&!document.fullscreenElement;
const podeCheia=()=>!!document.fullscreenEnabled&&!appCheio;
const noToque=()=>!!(navigator.maxTouchPoints&&matchMedia('(pointer:coarse)').matches);
// Um lado só. 'landscape' aceitaria os dois e o sensor ficaria trocando.
async function travaTela(){
 if(!noToque()||document.hidden)return;
 try{await screen.orientation.lock('landscape-primary')}catch{}
}
async function telaCheia(liga=true){
 querCheia=liga;
 try{
  if(liga&&!emCheia())await document.documentElement.requestFullscreen({navigationUI:'hide'});
  if(!liga&&emCheia())await document.exitFullscreen();
 }catch{}
 if(liga)await travaTela();
 return emCheia();
}
function pedido(titulo,texto,botoes){
 const p=$('#pedido');p.innerHTML='<div><h2 id="p-tit"></h2><p></p><div class="linha"></div></div>';
 p.querySelector('h2').textContent=titulo;p.querySelector('p').textContent=texto;
 for(const [i,[nome,f]] of botoes.entries()){const b=document.createElement('button');b.className=i?'sec':'cta';b.textContent=nome;b.onclick=()=>{p.hidden=true;Som.liga();Som.fx('clique');f?.()};p.querySelector('.linha').append(b)}
 p.hidden=false;p.querySelector('button').focus({preventScroll:true});
}
function perguntaCheia(){
 if(!noToque()||!podeCheia()||emCheia()||/[?&]instalar\b/.test(location.search))return;
 pedido('Jogar em tela cheia?','O jogo fica maior e a tela não gira quando você vira o celular.',[
  ['Sim, tela cheia',async()=>{if(!await telaCheia())pedido('Não deu desta vez','O navegador não liberou a tela cheia agora. Você pode tentar de novo no botão de tela cheia.',[['Entendi']])}],
  ['Agora não',()=>pedido('Dá para ligar depois','Use o botão de tela cheia no canto da tela inicial ou nos Ajustes.',[['Entendi']])]
 ]);
}
function icoSom(){for(const b of ['#b-som','#i-som-b'])$(b).innerHTML=ic(Som.mudo?'mudo':'som')}
function trocaSom(){Som.liga();dados.mudo=Som.alterna();salva();icoSom()}

const CONTROLES=[['vMus','Música',0,1,.05,1],['vEfe','Efeitos',0,1,.05,1],['vAmb','Ambiente',0,1,.05,1],['sens','Giro da câmera',.4,1.8,.1,1],['dist','Distância da câmera',3.2,6,.1,4.15]];
function ajustes(volta){
 const chave=(k,nome,on)=>`<label class="chave"><input type="checkbox" data-c="${k}" ${on?'checked':''}><i></i>${nome}</label>`;
 cartao(`<div class="cx opcoes"><h2>Ajustes</h2><div class="grade"><div>${CONTROLES.map(([k,n,a,b,s,p])=>`<label class="regua"><span>${n}</span><input type="range" data-k="${k}" min="${a}" max="${b}" step="${s}" value="${dados[k]??p}"></label>`).join('')}</div><div>${chave('som','Som ligado',!Som.mudo)}${podeCheia()?chave('cheia','Tela cheia',emCheia()):''}${chave('trilha','Pegadas até o objetivo',dados.trilha!==false)}${chave('tremor','Tremor da câmera',dados.tremor!==false)}${chave('leve','Gráficos leves',!!dados.leve)}</div></div><div class="linha"><button class="cta">Pronto</button><button class="sec">Como jogar</button></div></div>`,c=>{
  Som.liga();
  c.querySelectorAll('[data-k]').forEach(e=>{
   e.oninput=()=>{dados[e.dataset.k]=+e.value;Som.volumes()};
   e.onchange=()=>{salva();if(e.dataset.k==='vEfe')Som.fx('item')};
  });
  c.querySelectorAll('[data-c]').forEach(e=>e.onchange=async()=>{
   const k=e.dataset.c,v=e.checked;
   if(k==='som'){if(Som.mudo===v)trocaSom();return}
   if(k==='cheia'){e.checked=await telaCheia(v);return}
   dados[k]=v;salva();
   if(k==='leve')tamanho();if(k==='trilha')J.rotaT=0;
  });
  c.querySelector('.cta').onclick=()=>{Som.fx('clique');volta?volta():c.hidden=true};
  c.querySelector('.sec').onclick=()=>ajuda(()=>ajustes(volta));
 });
}
function iniciarAjustes(){
 icoSom();
 $('#b-som').onclick=$('#i-som-b').onclick=trocaSom;
 $('#i-aj').onclick=()=>ajustes();
 $('#i-cheia').hidden=!podeCheia();$('#g-cheia').hidden=!podeCheia();
 $('#i-cheia').onclick=()=>telaCheia(!emCheia());
 $('#g-cheia').onclick=()=>telaCheia();
 // Se ela cair no meio do jogo (gesto de voltar, troca de aplicativo), o próximo toque religa.
 addEventListener('pointerup',e=>{if(querCheia&&!emCheia()&&!e.target.closest?.('#i-cheia,#pedido,[data-c=cheia],.chave'))telaCheia()},true);
 document.addEventListener('fullscreenchange',()=>{tamanho();if(emCheia())travaTela();const c=$('[data-c=cheia]');if(c)c.checked=emCheia()});
 screen.orientation?.addEventListener?.('change',()=>{if(emCheia())travaTela()});
 addEventListener('pagehide',()=>{try{screen.orientation.unlock()}catch{}});
 perguntaCheia();
}
