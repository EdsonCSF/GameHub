// Transformação da meia-noite: a escuridão enche uma barra e, por alguns segundos, o herói vira a própria versão sombria
'use strict';
const Trevas = {
  DUR: 21, comeca() { J.corr = 0; J.trevas = 0; J.avisoT = 0; document.body.classList.remove('trevas', 'quase'); },
  soma(v) { if (J.trevas > 0 || J.fase !== 'jogo') return; J.corr = clamp(J.corr + v, 0, 100); if (J.corr >= 60 && J.avisoT < 1) { J.avisoT = 1; Som.fx('coracao'); avisa('A escuridão está subindo', 'Fique perto da luz ou use um Antídoto.', 2.4); } if (J.corr >= 100) this.vira(); },
  vira() { // o herói vira a versão da meia-noite
    const R = J.run, k = R.h; J.trevas = this.DUR; Mini.ativo && Mini.fechaSai(); if (P.esc) saiEsconderijo(); P.agacha = false; P.cd = 0; P.fol = 100; P.cansado = 0; P.presa = P.choque = 0; P.inv = Math.max(P.inv, 1.5);
    P.rig.veste(k + '-noite'); P.rig.aura.value.set('#5a1a9a'); Som.fx('trovao', .8); Som.fx('fantasma'); Som.voz('especial'); treme(.5); document.body.classList.add('trevas'); document.body.classList.remove('quase'); folhaFx('espectro', P.x, 1.3, P.z, 4.2, 1.2, { seg: P, cor: '#7a2ad8', a: .7 }); domoFx(P.x, 1, P.z, 5, '#3a1470', 1); chaoFx(P.x, P.z, 3.4, '#6a2ac8', 2, 1.6);
    Par.nuvem(34, P.x, 1, P.z, 5, ['#5a1ab8', '#2a0a48', '#a02a6a'], { r: .3, r1: .05, v: 1.1, at: 1.5, ad: .5 }); avisa(FICHA[k].nome + ' da Meia-Noite', 'Mais força e velocidade. Não conserta nem se esconde.', 3); botoes(); hud(); foco = null; if (navigator.vibrate) try { navigator.vibrate([60, 40, 120]); } catch (e) { }
  },
  volta(cura) { const R = J.run; J.trevas = 0; P.rig.veste(R.h); P.rig.aura.value.set(0); document.body.classList.remove('trevas'); Som.fx(cura ? 'mariposa' : 'fim2'); Par.nuvem(28, P.x, 1, P.z, 4, cura ? ['#8affd8', '#fff'] : ['#5a2a8a', '#c8b0e0'], { f: cura ? 3 : 0, r: .16, v: 1, sobe: 1 }); folhaFx(cura ? 'cristal' : 'vapor', P.x, 1.2, P.z, 3.4, .9, { seg: P }); J.corr = cura ? 0 : 35; J.avisoT = 0;
    if (cura) avisa('Você voltou ao normal', 'O Antídoto limpou a escuridão.', 2); else { P.fol = 0; P.cansado = 1.6; const dói = R.vida > 1; if (dói) { R.vida--; J.dano = .7; Som.voz('dor'); } avisa('A escuridão passou', dói ? 'Ela levou um coração e toda a sua energia.' : 'Você ficou sem energia.', 2.6); } hud(); },
  antidoto() { if (J.trevas > 0) { this.volta(true); return true; } if (J.corr < 5) { avisa('Você não precisa agora', 'O Antídoto limpa a barra roxa.', 1.6); return false; } J.corr = Math.max(0, J.corr - 60); J.avisoT = J.corr >= 60 ? 1 : 0; Som.fx('mariposa'); folhaFx('cristal', P.x, 1.2, P.z, 3, .9, { seg: P }); avisa('Escuridão controlada', '', 1.4); return true; },
  onda() { // junto com o poder, a versão sombria empurra quem estiver perto
    domoFx(P.x, 1, P.z, 12, '#a04aff', .9); chaoFx(P.x, P.z, 12, '#a04aff', 1, .9); treme(.35); for (const v of J.vil) if (Math.hypot(v.x - P.x, v.z - P.z) < 12) v.tonto(3); },
  luz() { for (const c of J.coisas) if (c.t === 'ger' && c.ok && Math.hypot(c.x - P.x, c.z - P.z) < 9) return true; return false; },
  passo(dt) {
    if (J.trevas > 0) { J.trevas -= dt; P.fol = Math.min(100, P.fol + dt * 30); if (P.cd > 0) P.cd = Math.max(0, P.cd - dt * 2.2); if (Math.random() < dt * (leve ? 14 : 26)) Par.solta(P.x + (Math.random() - .5) * .7, P.y + Math.random() * 1.7, P.z + (Math.random() - .5) * .7, 0, .7, 0, Math.random() < .6 ? '#8a3aff' : '#ff3a7a', { r: .1, r1: .02, v: .9, a: .55 }); if (J.trevas <= 0) this.volta(false); return; }
    if (P.esc) return; const caca = J.vil.some(v => v.s === 'caca'), perto = J.luzT = (J.luzN = (J.luzN || 0) - dt) < 0 ? (J.luzN = .4, this.luz()) : J.luzT;
    let v = (caca ? 2.2 : 0) + (J.meia ? 2.4 * (P.luz ? .75 : 1.25) : 0); if (perto) v = v * .5 - 2.5; else if (!v && J.corr > 0) v = -.15; if (v > 0) this.soma(v * dt); else J.corr = Math.max(0, J.corr + v * dt); if (J.corr < 45) J.avisoT = 0; document.body.classList.toggle('quase', J.corr >= 75);
  }
};
