// Escolha do modo de jogo. Cada modo guarda o próprio progresso; a expedição salva continua onde estava
'use strict';
const MODOS = {
  exp: { nome: 'Expedição', desc: 'Viaje de trem, ligue os geradores e fuja antes da partida.', marca: () => dados.recorde ? 'Melhor: estação ' + dados.recorde : 'Comece por aqui', abre: () => menu() },
  noite: { nome: 'Sobreviva até o amanhecer', desc: 'Aguente da meia-noite às 6h com câmeras, portas e pouca energia.', marca: () => 'Noite ' + Noite.proxima(), abre: () => menu() },
  porta: { nome: 'Porteiro da Bilheteria 13', desc: 'Confira cada visitante e barre quem estiver disfarçado.', marca: () => 'Turno ' + Porteiro.proximo(), abre: () => Porteiro.inicia() }
};
function modos() {
  J.fase = 'inicio'; Som.modo = 'menu'; for (const q of ['#inicio', '#menu', '#hud', '#cartao', '#guiche', '#cams']) $(q).hidden = true; $('#modos').hidden = false; document.body.classList.remove('oculta', 'trevas', 'quase');
  $('#m-ing').innerHTML = ic('ingresso') + dados.ing;
  $('#m-lista').innerHTML = Object.entries(MODOS).map(([k, m]) => `<article><button class="modo" data-m="${k}" style="--f:url(img/modos/${k}.webp?v=1)"><em>${m.marca()}</em><b>${m.nome}</b><span>${m.desc}</span></button>${k === 'exp' && dados.run ? `<button class="sec" data-seguir>Continuar • Estação ${dados.run.n}</button>` : ''}</article>`).join('');
}
$('#m-lista').onclick = e => {
  const b = e.target.closest('button'); if (!b) return; Som.liga(); Som.fx('clique'); $('#modos').hidden = true;
  if ('seguir' in b.dataset) { J.modo = 'exp'; return menu(true); } J.modo = b.dataset.m; MODOS[J.modo].abre();
};
$('#m-volta').onclick = () => { Som.fx('clique'); inicio(); };
