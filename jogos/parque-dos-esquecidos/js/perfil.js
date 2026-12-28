// Perfil do jogador: nível, partidas e progresso geral, e a ficha do herói em uso. Abre no rosto, no lobby
'use strict';
const Perfil = {
  // quem já jogava antes do perfil existir começa com o que o progresso salvo comprova
  prepara() {
    if (dados.est) return; const e = Math.max(0, (dados.recorde || 0) - 1), n = Math.max(0, (dados.noite?.n || 1) - 1), t = Math.max(0, (dados.porteiro?.n || 1) - 1);
    dados.est = { xp: e * 40 + n * 60 + t * 40 + dados.frag.length * 15, part: (dados.recorde || dados.run ? 1 : 0) + n + t, est: e, noites: n, turnos: t, ger: 0, calm: 0, her: {} }; dados.nv = this.nivel().n;
  },
  soma(k, xp = 0) { const e = dados.est; e[k] = (e[k] || 0) + 1; e.xp += xp; Missoes.conta(k); salva(); },
  partida(h) { if (h) dados.est.her[h] = (dados.est.her[h] || 0) + 1; this.soma('part', 10); },
  // o nível 2 pede 100 pontos, e cada um seguinte pede 40 a mais
  nivel() { let n = 1, tem = dados.est.xp, quer = 100; while (tem >= quer) { tem -= quer; n++; quer += 40; } return { n, tem, quer }; },
  // ao voltar para o lobby: 10 ingressos por nível novo
  premio() { const n = this.nivel().n, g = n - dados.nv; if (g <= 0) return false; dados.nv = n; dados.ing += g * 10; dados.estr += g * 5; salva(); return () => { Som.fx('certo'); avisa(`Você chegou ao nível ${n}!`, `Ganhou ${g * 10} ingressos e ${g * 5} estrelas.`, 4); }; },
  abre() {
    if (J.modo !== 'lobby' || J.fase !== 'jogo' || J.pausa || J.painel) return; Som.liga(); Som.fx('clique');
    const e = dados.est, v = this.nivel(), k = J.heroi, f = FICHA[k], q = Object.keys(dados.visuais).reduce((s, h) => s + dados.visuais[h].length, 0), jogos = e.her[k] || 0;
    const num = [[e.part, 'partidas'], [e.ger, 'geradores ligados'], [e.calm, 'vilões acalmados'], [`${dados.frag.length}/${MEMORIAS.length}`, 'memórias'], [`${HEROIS.filter(livre).length}/${HEROIS.length}`, 'personagens'], [`${q}/${HEROIS.reduce((s, h) => s + visuaisDe(h).length, 0)}`, 'visuais']];
    const rec = [['Expedição', dados.recorde ? 'Estação ' + dados.recorde : 'Ainda não jogou'], ['Até o amanhecer', e.noites ? e.noites + (e.noites > 1 ? ' noites vencidas' : ' noite vencida') : 'Nenhuma noite vencida'], ['Depois da Meia-Noite', e.luas ? e.luas + (e.luas > 1 ? ' noites vencidas' : ' noite vencida') : 'Nenhuma noite vencida'], ['Esconde-esconde', e.brinca ? e.brinca + (e.brinca > 1 ? ' rodadas vencidas' : ' rodada vencida') : 'Nenhuma rodada vencida'], ['Caçada', e.cacadas ? e.cacadas + (e.cacadas > 1 ? ' caçadas vencidas' : ' caçada vencida') : 'Nenhuma caçada vencida'], ['Bilheteria 13', e.turnos ? e.turnos + (e.turnos > 1 ? ' turnos cumpridos' : ' turno cumprido') : 'Nenhum turno cumprido']];
    Lobby.cartaz(`<div class="cx" style="--h:${f.cor}"><section><header><i class="cara"></i><div><input id="pf-nome" maxlength="16" autocapitalize="words" autocomplete="off" spellcheck="false" enterkeyhint="done" aria-label="Seu apelido" placeholder="Seu apelido"><p><b>Nível ${v.n}</b><span>${v.tem} de ${v.quer} pontos</span></p><i class="barra"><u style="width:${v.tem / v.quer * 100}%"></u></i></div></header><div class="pf-num">${num.map(([n, t]) => `<span><b>${n}</b>${t}</span>`).join('')}</div><dl>${rec.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section><section>${Lobby.ficha(k)}<p class="dica">${jogos ? `${jogos} ${jogos > 1 ? 'partidas' : 'partida'} com ${f.nome}.` : `Nenhuma partida com ${f.nome} ainda.`}</p><div class="linha"><button class="cta" data-a="volta">Voltar</button><button class="sec" data-a="troca">Trocar personagem</button></div></section></div>`, c => {
      cara(c.querySelector('.cara'), k, 2); const i = c.querySelector('input'); i.value = dados.nome || ''; const guarda = () => { dados.nome = i.value.trim(); salva(); }; i.onchange = guarda; i.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') i.blur(); };
      c.querySelector('[data-a=troca]').onclick = () => { Lobby.fecha(); Lobby.abre('trocar'); };
    }, 'perfil');
  }
};
// Missões do dia: três por dia, iguais para quem joga na mesma data. Pagam estrelas, a moeda do Camarim
// cada linha: o que conta (chave de Perfil.soma), meta, texto. Uma missão sai de cada grupo
const MISSOES = [
  [['ger', 5, 'Ligue 5 geradores'], ['part', 2, 'Comece 2 partidas'], ['ing', 30, 'Junte 30 ingressos']],
  [['est', 2, 'Conclua 2 estações da Expedição'], ['calm', 2, 'Acalme 2 vilões'], ['ger', 9, 'Ligue 9 geradores']],
  [['turnos', 1, 'Cumpra 1 turno na Bilheteria 13'], ['barra', 3, 'Barre 3 disfarçados na Bilheteria 13'], ['noites', 1, 'Aguente 1 noite até o amanhecer']]
];
const PAGA = [10, 10, 15], PAGA_TUDO = 10, PAGA_MODO = { est: 2, turnos: 4, noites: 8, luas: 8, brinca: 8, cacadas: 8 };
const Missoes = {
  data() { const d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); },
  // as missões de hoje; muda sozinho quando o dia vira
  hoje() {
    const d = this.data(); if (dados.dia?.d !== d) dados.dia = { d, p: {}, ok: [] }; const n = Math.floor(Date.UTC(d / 10000 | 0, (d / 100 | 0) % 100 - 1, d % 100) / 864e5);
    const l = MISSOES.map((g, i) => g[(n * (i + 1) + (n / 3 | 0)) % g.length]); if (l[0][0] === l[1][0]) l[0] = MISSOES[0][1]; return l;
  },
  conta(k, n = 1) {
    const l = this.hoje(), D = dados.dia; if (PAGA_MODO[k]) { dados.estr += PAGA_MODO[k]; Moedas.mostra(PAGA_MODO[k]); } D.p[k] = (D.p[k] || 0) + n;
    l.forEach(([q, meta, txt], i) => { if (q !== k || D.ok.includes(i) || D.p[k] < meta) return; D.ok.push(i); const tudo = D.ok.length === l.length, g = PAGA[i] + (tudo ? PAGA_TUDO : 0); dados.estr += g; salva(); setTimeout(() => { Som.fx('certo'); avisa(tudo ? 'Missões do dia completas!' : 'Missão completa!', `${txt}: ${g} estrelas.`, 4); }, 1200); });
  },
  botao() { this.hoje(); const b = $('#b-missoes'), n = dados.dia.ok.length; b.hidden = $('#b-moedas').hidden = false; b.querySelector('b').textContent = n + '/' + MISSOES.length; },
  abre() {
    if (J.modo !== 'lobby' || J.fase !== 'jogo' || J.pausa || J.painel) return; Som.liga(); Som.fx('clique'); const l = this.hoje(), D = dados.dia;
    Lobby.cartaz(`<div class="cx missoes"><h2>Missões do dia</h2><p>Mudam à meia-noite. Quem completa as três ganha mais ${PAGA_TUDO} estrelas.</p><ul>${l.map(([k, m, t], i) => { const ok = D.ok.includes(i), v = ok ? m : Math.min(m, D.p[k] || 0); return `<li class="${ok ? 'ok' : ''}"><b>${t}</b><i class="barra"><u style="width:${v / m * 100}%"></u></i><span>${ok ? 'Feita' : v + ' de ' + m}</span><em>${ic('estrela')}${PAGA[i]}</em></li>`; }).join('')}</ul><p class="dica">Você também ganha ${PAGA_MODO.est} estrelas por estação, ${PAGA_MODO.turnos} por turno, ${PAGA_MODO.noites} por noite vencida em cada modo e 5 a cada nível.</p><div class="linha"><button class="cta" data-a="volta">Voltar</button><button class="sec" data-a="moedas">Como ganhar</button></div></div>`, c => c.querySelector('[data-a=moedas]').onclick = () => Moedas.abre());
  }
};

// Ingressos e estrelas: o que cada um compra e como se ganha. Abre no lobby, nas lojas e nas missões
const Moedas = {
  abre() {
    Som.liga(); Som.fx('clique'); const li = (t, v) => `<li><span>${t}</span><b>${v}</b></li>`, V = [['ingresso', 'Ingressos', dados.ing, 'Compram personagens, itens e espaço na mochila, na <b>Loja do parque</b>.', [
      ['Pegar os que brilham no chão', '1 cada'], ['Pegar os roxos, que aumentam a corrupção', '5 cada'], ['Acalmar um vilão', 'até 8'], ['Acertar na Bilheteria 13', '3 a 5'], ['Concluir uma estação da Expedição', '12 ou mais'], ['Vencer Meia-Noite, Caçada, Esconde-esconde ou Amanhecer', '16 ou mais'], ['Subir de nível', '10']]],
    ['estrela', 'Estrelas', dados.estr, 'Compram roupas e cores, no <b>Camarim</b>, a tenda da praça.', [
      ['Missões do dia', '10 a 15 cada'], ['Completar as três missões', `mais ${PAGA_TUDO}`], ['Vencer Meia-Noite, Caçada, Esconde-esconde ou Amanhecer', PAGA_MODO.noites], ['Cumprir um turno na Bilheteria 13', PAGA_MODO.turnos], ['Concluir uma estação da Expedição', PAGA_MODO.est], ['Subir de nível', '5']]]];
    Lobby.cartaz(`<div class="cx moedas"><h2>Como ganhar</h2><div>${V.map(([i, n, q, t, l]) => `<section class="${i}"><h3>${ic(i)}${n}<em>Você tem ${q}</em></h3><p>${t}</p><ul>${l.map(x => li(...x)).join('')}</ul></section>`).join('')}</div><div class="linha"><button class="cta" data-a="volta">Entendi</button></div></div>`, null, 'sobre');
  },
  // aviso curto quando uma partida paga estrelas
  mostra(n) { const e = document.createElement('div'); e.className = 'ganhou'; e.setAttribute('role', 'status'); e.innerHTML = `${ic('estrela')}+${n} ${n > 1 ? 'estrelas' : 'estrela'}`; document.body.append(e); setTimeout(() => e.remove(), 3600); }
};
