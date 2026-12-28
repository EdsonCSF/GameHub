// Perfil do jogador: nível, partidas e progresso geral, e a ficha do herói em uso. Abre no rosto, no lobby
'use strict';
const Perfil = {
  // quem já jogava antes do perfil existir começa com o que o progresso salvo comprova
  prepara() {
    if (dados.est) return; const e = Math.max(0, (dados.recorde || 0) - 1), n = Math.max(0, (dados.noite?.n || 1) - 1), t = Math.max(0, (dados.porteiro?.n || 1) - 1);
    dados.est = { xp: e * 40 + n * 60 + t * 40 + dados.frag.length * 15, part: (dados.recorde || dados.run ? 1 : 0) + n + t, est: e, noites: n, turnos: t, ger: 0, calm: 0, her: {} }; dados.nv = this.nivel().n;
  },
  soma(k, xp = 0) { const e = dados.est; e[k] = (e[k] || 0) + 1; e.xp += xp; salva(); },
  partida(h) { if (h) dados.est.her[h] = (dados.est.her[h] || 0) + 1; this.soma('part', 10); },
  // o nível 2 pede 100 pontos, e cada um seguinte pede 40 a mais
  nivel() { let n = 1, tem = dados.est.xp, quer = 100; while (tem >= quer) { tem -= quer; n++; quer += 40; } return { n, tem, quer }; },
  // ao voltar para o lobby: 10 ingressos por nível novo
  premio() { const n = this.nivel().n, g = n - dados.nv; if (g <= 0) return false; dados.nv = n; dados.ing += g * 10; salva(); return () => { Som.fx('certo'); avisa(`Você chegou ao nível ${n}!`, `Ganhou ${g * 10} ingressos.`, 4); }; },
  abre() {
    if (J.modo !== 'lobby' || J.fase !== 'jogo' || J.pausa || J.painel) return; Som.liga(); Som.fx('clique');
    const e = dados.est, v = this.nivel(), k = J.heroi, f = FICHA[k], q = Object.keys(dados.visuais).reduce((s, h) => s + dados.visuais[h].length, 0), jogos = e.her[k] || 0;
    const num = [[e.part, 'partidas'], [e.ger, 'geradores ligados'], [e.calm, 'vilões acalmados'], [`${dados.frag.length}/${MEMORIAS.length}`, 'memórias'], [`${HEROIS.filter(livre).length}/${HEROIS.length}`, 'personagens'], [`${q}/${HEROIS.reduce((s, h) => s + visuaisDe(h).length, 0)}`, 'visuais']];
    const rec = [['Expedição', dados.recorde ? 'Estação ' + dados.recorde : 'Ainda não jogou'], ['Até o amanhecer', e.noites ? e.noites + (e.noites > 1 ? ' noites vencidas' : ' noite vencida') : 'Nenhuma noite vencida'], ['Bilheteria 13', e.turnos ? e.turnos + (e.turnos > 1 ? ' turnos cumpridos' : ' turno cumprido') : 'Nenhum turno cumprido']];
    Lobby.cartaz(`<div class="cx" style="--h:${f.cor}"><section><header><i class="cara"></i><div><input id="pf-nome" maxlength="16" autocapitalize="words" autocomplete="off" spellcheck="false" enterkeyhint="done" aria-label="Seu apelido" placeholder="Seu apelido"><p><b>Nível ${v.n}</b><span>${v.tem} de ${v.quer} pontos</span></p><i class="barra"><u style="width:${v.tem / v.quer * 100}%"></u></i></div></header><div class="pf-num">${num.map(([n, t]) => `<span><b>${n}</b>${t}</span>`).join('')}</div><dl>${rec.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section><section>${Lobby.ficha(k)}<p class="dica">${jogos ? `${jogos} ${jogos > 1 ? 'partidas' : 'partida'} com ${f.nome}.` : `Nenhuma partida com ${f.nome} ainda.`}</p><div class="linha"><button class="cta" data-a="volta">Voltar</button><button class="sec" data-a="troca">Trocar personagem</button></div></section></div>`, c => {
      cara(c.querySelector('.cara'), k, 2); const i = c.querySelector('input'); i.value = dados.nome || ''; const guarda = () => { dados.nome = i.value.trim(); salva(); }; i.onchange = guarda; i.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') i.blur(); };
      c.querySelector('[data-a=troca]').onclick = () => { Lobby.fecha(); Lobby.abre('trocar'); };
    }, 'perfil');
  }
};
