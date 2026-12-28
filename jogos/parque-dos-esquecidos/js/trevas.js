// Transformação da meia-noite. Três condições: já passou da meia-noite, a corrupção está cheia e a lua descansou.
// Com a lua pronta há poucos segundos para escolher a hora. Quem não escolhe vira à força e perde um coração.
'use strict';
const Trevas = {
  DUR: 12, JANELA: 14, DESCANSO: 90, // segundos transformado, para decidir e de descanso
  comeca() { J.corr = 0; J.trevas = 0; J.avisoT = 0; J.quis = false; J.janela = 0; J.descansa = 0; J.meiaEm = 0; document.body.classList.remove('trevas', 'quase'); },
  soma(v) { if (J.modo === 'esconde' || J.modo === 'cacada') return;
    if (J.trevas > 0 || J.descansa > 0 || J.fase !== 'jogo') return; J.corr = clamp(J.corr + v, 0, 100);
    if (J.corr >= 60 && J.avisoT < 1) { J.avisoT = 1; Som.fx('coracao'); avisa('A corrupção está subindo', J.meia ? 'Quando encher, a lua acende.' : 'Ela só tem efeito depois da meia-noite.', 2.4); }
  },
  // o que falta para poder virar; null quando a lua está pronta
  falta() { return !J.meia ? ['A lua ainda dorme', 'Ela só acorda à meia-noite.'] : J.descansa > 0 ? ['A lua está descansando', `Faltam ${Math.ceil(J.descansa)} segundos.`] : J.janela > 0 ? null : ['Corrupção em ' + Math.floor(J.corr) + '%', 'Perseguições, golpes e ingressos roxos enchem a barra.']; },
  quer() { if (J.modo === 'cacada') return Cacada.bote(); if (J.modo === 'meia') return Lua.bote(); if (J.fase !== 'jogo' || J.pausa || Mini.ativo || P.esc || J.trevas > 0) return; const f = this.falta(); if (f) { Som.fx('erro'); return avisa(f[0], f[1], 2); } this.vira(true); },
  vira(quis = false) {
    const R = J.run, k = R.h; J.trevas = this.DUR; J.janela = 0; J.quis = quis; J.salvos = 0; Mini.ativo && Mini.fechaSai(); if (J.ve !== null) Noite.fechaCam(); if (P.esc) saiEsconderijo(); P.agacha = false; P.cd = 0; P.fol = 100; P.cansado = 0; if (P.presa > 0) estoura(); P.choque = 0; P.inv = Math.max(P.inv, .6);
    P.rig.veste(k + '-noite'); Som.fx('trovao', .8); Som.fx('fantasma'); Som.voz('especial'); treme(.5); document.body.classList.add('trevas'); document.body.classList.remove('quase'); folhaFx('espectro', P.x, 1.3, P.z, 4.2, 1.2, { seg: P, cor: NOITE[k].c, a: .7 }); domoFx(P.x, 1, P.z, 5, '#3a1470', 1); chaoFx(P.x, P.z, 3.4, NOITE[k].c, 2, 1.6);
    Par.nuvem(34, P.x, 1, P.z, 5, [NOITE[k].c, '#5a1ab8', '#2a0a48'], { r: .3, r1: .05, v: 1.1, at: 1.5, ad: .5 }); avisa(FICHA[k].noite ? `Agora você é o ${FICHA[k].noite.nome}!` : 'Agora quem caça é você!', quis ? 'Encoste nos vilões para fazê-los voltar ao normal.' : 'Encoste nos vilões. No fim, a escuridão cobra um coração.', 3);
    for (const v of J.vil) if (!v.calmo) marca(v, 'olho', '#e6a8ff', this.DUR); botoes(); hud(); foco = null; if (navigator.vibrate) try { navigator.vibrate([60, 40, 120]); } catch (e) { }
  },
  volta(cura) {
    const R = J.run, bem = cura || J.quis; J.trevas = 0; for (const m of J.marcas) if (J.vil.includes(m.o)) m.t = 0; P.rig.veste(corpo(R.h)); P.rig.aura.value.set(0); document.body.classList.remove('trevas'); P.inv = Math.max(P.inv, 2); Som.fx(bem ? 'mariposa' : 'fim2'); Par.nuvem(28, P.x, 1, P.z, 4, bem ? ['#8affd8', '#fff'] : ['#5a2a8a', '#c8b0e0'], { f: bem ? 3 : 0, r: .16, v: 1, sobe: 1 }); folhaFx(bem ? 'cristal' : 'vapor', P.x, 1.2, P.z, 3.4, .9, { seg: P }); J.corr = 0; J.avisoT = 0; J.descansa = this.DESCANSO;
    const n = J.salvos, s = n ? `Você acalmou ${n} ${n > 1 ? 'vilões' : 'vilão'}.` : '';
    if (bem) avisa('Você voltou ao normal', s || 'A lua precisa descansar.', 2.2);
    else { P.fol = 0; P.cansado = 1.6; const doi = R.vida > 1; if (doi) { R.vida--; J.dano = .7; Som.voz('dor'); } avisa('A escuridão passou', doi ? 'Você virou sem querer e perdeu um coração.' : 'Você ficou sem energia.', 2.8); }
    hud();
  },
  antidoto() { if (J.modo === 'meia') return Lua.antidoto(); if (J.trevas > 0) { this.volta(true); return true; } if (J.janela > 0) { J.janela = 0; J.corr = 100; } if (J.corr < 5) { avisa('Você não precisa agora', 'O Antídoto limpa a barra roxa.', 1.6); return false; } J.corr = Math.max(0, J.corr - 60); J.avisoT = J.corr >= 60 ? 1 : 0; Som.fx('mariposa'); folhaFx('cristal', P.x, 1.2, P.z, 3, .9, { seg: P }); avisa('Escuridão controlada', '', 1.4); return true; },
  onda() { // junto com o poder, a versão sombria paralisa quem estiver perto: fica fácil encostar
    domoFx(P.x, 1, P.z, 12, '#a04aff', .9); chaoFx(P.x, P.z, 12, '#a04aff', 1, .9); treme(.35); for (const v of J.vil) if (Math.hypot(v.x - P.x, v.z - P.z) < 12 && !v.calmo) { if (v.bravo) v.tonto(4); else v.gelo = 3; } },
  // durante a meia-noite do herói, o vilão corre dele; se for alcançado, lembra quem era
  foge(v, d, dt) {
    const M = J.M; v.sus = 0; v.d = d; v.gelo = Math.max(0, (v.gelo || 0) - dt);
    if (v.s === 'oculto') { if (d < 2.6) { v.m.g.visible = true; v.e.escondido = v.e.espia = false; this.acalma(v); } return v.põe(); }
    if (v.s !== 'foge') { v.muda('foge'); v.dest = null; v.poste = null; v.e.agacha = v.e.ar = false; v.e.corre = true; }
    v.y = damp(v.y, 0, 7, dt); noiteVilao(v);
    if (d < 1.95 && v.y < 1.6) { this.acalma(v); return v.põe(); }
    if (v.gelo > 0) { v.e.v = 0; v.yaw += Math.sin(J.t * 40) * dt * 2; if (Math.random() < .3) Par.solta(v.x, 1.4, v.z, 0, .4, 0, '#c88aff', { f: 3, r: .12, v: .5 }); return v.põe(); }
    if (v.isca > J.t && J.isca) { if (v.vai(J.isca.x, J.isca.z, VELV[v.k][1] * .8, dt)) v.e.v = 0; v.dest = null; return v.põe(); } // a cartola da Lucky engana até quem foge
    if (d > 22) { v.e.v = damp(v.e.v, 0, 6, dt); v.yaw += clamp(angDiff(v.yaw, Math.atan2(P.x - v.x, P.z - v.z)), -3 * dt, 3 * dt); return v.põe(); } // longe o bastante: espia de lá
    if (!v.dest || (v.ft = (v.ft || 0) - dt) < 0) {
      v.ft = 1.6; let b = null, m = -1e9; const a0 = Math.atan2(v.x - P.x, v.z - P.z);
      for (let i = 0; i < 9; i++) { const a = a0 + (i - 4) * .5, q = 9 + i % 3 * 3, x = v.x + Math.sin(a) * q, z = v.z + Math.cos(a) * q; if (Math.abs(x) > 50 || Math.abs(z) > 50) continue; const c = M.cel(x, z); if (c < 0 || !M.alc[c]) continue; const n = Math.hypot(x - P.x, z - P.z) - Math.abs(i - 4) * 1.2 + Math.random() * 2; if (n > m) { m = n; b = [x, z]; } }
      v.dest = b || M.pos(M.perto((Math.random() - .5) * 90, (Math.random() - .5) * 80, M.alc)); v.cam = null;
    }
    if (v.vai(v.dest[0], v.dest[1], VELV[v.k][1] * (J.modo === 'meia' ? Math.min(.95, .7 + J.run.n * .04) : .74), dt)) v.dest = null; v.põe();
  },
  acalma(v) {
    const n = J.modo === 'meia' ? 3 : 8; v.paz = J.rel + (J.modo === 'noite' ? 25 : 45); v.virou = 0; v.dest = null; v.gelo = 0; if (v.rig.k !== v.k) v.rig.veste(v.k); v.s = 'foge'; v.tonto(2.2); v.e.v = 0; J.salvos++; Perfil.soma('calm', 5); J.run.salvos = (J.run.salvos || 0) + 1; ganha(n); for (const m of J.marcas) if (m.o === v) m.t = 0;
    Som.fx('gerador'); Som.fx('fragmento'); treme(.25); folhaFx('cristal', v.x, 1.4, v.z, 4.4, 1); domoFx(v.x, 1.2, v.z, 4, '#8affd8', .9); chaoFx(v.x, v.z, 4, '#ffe08a', 2, 1.2); Par.nuvem(40, v.x, 1.4, v.z, 5, ['#ffe08a', '#8affd8', '#fff'], { f: 3, r: .18, v: 1.3, sobe: 1, at: 1.4 });
    avisa(`${FICHAV[v.k].nome} lembrou quem era!`, `Mais ${n} ingressos. Ele fica calmo por um tempo.`, 2); if (J.modo === 'meia') Lua.acalmou(v); if (navigator.vibrate) try { navigator.vibrate(70); } catch (e) { } hud();
  },
  luz() { if (J.modo === 'noite' && Noite.dentro(P.x, P.z) && Noite.E > 0) return true; for (const c of J.coisas) if (c.t === 'ger' && c.ok && Math.hypot(c.x - P.x, c.z - P.z) < 9) return true; return false; },
  passo(dt) {
    for (const v of J.vil) if (v.calmo && v.s !== 'tonto' && Math.random() < dt * 5) Par.solta(v.x + (Math.random() - .5) * .8, v.y + .6 + Math.random() * 1.6, v.z + (Math.random() - .5) * .8, 0, .5, 0, Math.random() < .5 ? '#ffe08a' : '#8affd8', { f: 3, r: .1, v: 1.1, on: .3 });
    if (J.modo === 'esconde' || J.modo === 'cacada') return; if (J.modo === 'meia') return Lua.trevas(dt);
    if (J.trevas > 0) { J.trevas -= dt; P.fol = Math.min(100, P.fol + dt * 30); if (P.cd > 0) P.cd = Math.max(0, P.cd - dt * 2.2); if (J.trevas <= 0) this.volta(false); return; }
    if (J.descansa > 0 && (J.descansa -= dt) <= 0) { J.descansa = 0; Som.fx('mariposa'); }
    if (J.meia && J.rel - J.meiaEm > 5 && J.corr >= 100 && !(J.janela > 0) && !(J.descansa > 0)) { J.janela = this.JANELA; Som.fx('fantasma', .8); if (!this.ensina('heroi')) avisa('A lua acendeu!', `Toque nela em ${this.JANELA} segundos, ou você vira sem querer.`, 3); }
    if (J.janela > 0) { document.body.classList.add('quase'); if ((J.janela -= dt) <= 0) this.vira(); return; }
    if (P.esc) return; const caca = J.vil.some(v => v.s === 'caca'), perto = J.luzT = (J.luzN = (J.luzN || 0) - dt) < 0 ? (J.luzN = .4, this.luz()) : J.luzT;
    let v = (caca ? 2.2 : 0) + (J.meia ? (J.modo === 'noite' ? .35 : .5) * (P.luz ? .75 : 1.25) : 0); if (perto) v = v * .5 - 2; else if (!v && J.corr > 0) v = -.12; if (v > 0) this.soma(v * dt); else J.corr = Math.max(0, J.corr + v * dt); if (J.corr < 50) J.avisoT = 0; document.body.classList.toggle('quase', J.corr >= 90);
  },
  // cartão com o jogo parado, só na primeira vez de cada coisa
  ensina(q) {
    dados.viu = dados.viu || {}; if (dados.viu[q] || J.fase !== 'jogo') return false; dados.viu[q] = 1; salva(); const h = J.run.h, v = (J.vil.find(v => v.k !== 'tufo') || J.vil[0] || { k: 'ziper' }).k;
    const par = (a, b) => `<div class="antes"><img src="img/retratos/${a}.webp" alt=""><i>›</i><img src="img/retratos/${b}-noite.webp" alt=""></div>`;
    const T = { meia: [par(v, v), 'Meia-noite!', 'Os vilões viraram a versão da meia-noite. Eles ficaram:', ['Maiores e mais rápidos', 'Com a visão mais longa', 'Mais difíceis de despistar'], 'A lua também acordou para você. Se a corrupção (a barra roxa) encher, você pode virar a sua versão da meia-noite.'],
      heroi: [par(h, h), 'Vire o jogo', 'Já é meia-noite e a corrupção encheu. Toque na lua para virar a sua versão da meia-noite. Por 12 segundos:', ['Os vilões fogem de você', 'Nada fere você', 'Encostar em um vilão faz ele voltar ao normal e dá 8 ingressos'], 'Você tem 14 segundos para escolher a hora. Se não tocar, vira sem querer e perde um coração. Depois, a lua descansa por 90 segundos.'] }[q];
    Mini.ativo && Mini.fechaSai(); if (J.ve !== null) Noite.fechaCam(); resetInput(); J.lendo = true; J.pausa = true;
    cartao(`<div class="cx licao">${T[0]}<div class="cx"><h2>${T[1]}</h2><p>${T[2]}</p><ul>${T[3].map(x => `<li>${x}</li>`).join('')}</ul><p>${T[4]}</p><div class="linha"><button class="cta">Entendi</button></div></div></div>`, c => c.querySelector('.cta').onclick = () => { Som.fx('clique'); c.hidden = true; J.lendo = false; J.pausa = false; });
    return true;
  }
};
