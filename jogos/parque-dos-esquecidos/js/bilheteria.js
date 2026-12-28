'use strict';
// Tela inicial: apelido, continuar a viagem salva ou ir para o lobby
function inicio(){
 J.fase='inicio';cam.clearViewOffset();$('#inicio').hidden=false;$('#guiche').hidden=true;$('#painel').hidden=true;$('#cartao').hidden=true;$('#hud').hidden=true;Som.modo='menu';
 $('#apelido').value=dados.nome||'';
 const r=dados.run;
 $('#retomar').hidden=!r;
 $('#retomar').textContent=r?'Continuar • Estação '+r.n:'';
 $('#entrar').classList.toggle('cta',!r);$('#entrar').classList.toggle('sec',!!r);$('#entrar').textContent=r||dados.nome?'Ir para o lobby':'Entrar no parque';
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
 $('#passe').onsubmit=e=>{e.preventDefault();if(registrar())Lobby.entra()};
 $('#retomar').onclick=()=>{if(dados.run&&registrar())seguir()};
 inicio()
}
// volta para a expedição salva, com o herói e os itens que estavam nela
function seguir(){J.modo='exp';J.run=JSON.parse(JSON.stringify(dados.run));Som.liga();Som.fx('clique');estacao()}
