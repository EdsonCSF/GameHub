// O que sai do corpo de cada personagem à meia-noite. c: cor do contorno, t: tamanho, e: o que solta por segundo
'use strict';
// formas das partículas: 0 brilho/fumaça, 1 folha, 2 bolha, 3 estrela, 4 papel, 5 risco
const NOITE = {
  luna: { c: '#3a6aff', e: [[14, ['#9ab8ff', '#fff2b0'], { f: 3, r: .11, v: 1.3, vy: .5, on: .5, gi: 1 }], [9, '#2a3aa8', { r: .16, r1: .5, v: 1.4, vy: .5, a: .4 }]] },
  kika: { c: '#ff2a8a', e: [[13, ['#ff4aa8', '#ffd04a', '#6af0ff'], { f: 4, r: .06, v: 1.4, vy: .7, on: .6, gi: 6 }], [9, '#c01a6a', { r: .14, r1: .42, v: 1.1, vy: .8, a: .4 }]] },
  eco: { c: '#22e8d0', e: [[12, ['#6affea', '#d0fff6'], { f: 2, r: .07, v: 1.3, vy: .7, on: .4 }], [9, '#1a8a9a', { r: .16, r1: .5, v: 1.2, vy: .6, a: .4 }]] },
  nox: { c: '#a8ff3a', e: [[18, ['#d8ff7a', '#fff'], { f: 5, r: .15, v: .28, vy: 0, vh: 4 }], [9, '#5a9a1a', { r: .13, r1: .42, v: 1, vy: .8, a: .38 }]] },
  iris: { c: '#ff6a2a', e: [[12, ['#ff9a3a', '#ff4a6a', '#8a6aff'], { f: 1, r: .08, v: 1.6, vy: .5, on: .8, gi: 3, ad: .6 }], [9, '#b0301a', { r: .15, r1: .45, v: 1.1, vy: .8, a: .4 }]] },
  nevoa: { c: '#6a5aff', e: [[14, ['#5a4ad8', '#3ad0e0'], { r: .2, r1: .6, v: 1.6, vy: .35, on: .3, a: .2 }], [8, '#d8f8ff', { f: 3, r: .09, v: 1, vy: .3 }]] },
  mel: { c: '#ff4a2a', e: [[12, ['#ff6a3a', '#ffd08a'], { r: .05, v: 1.4, vy: 1.1, on: .6 }], [11, '#8a1a2a', { r: .18, r1: .55, v: 1.3, vy: .7, a: .42 }]] },
  zaza: { c: '#ffa01a', e: [[14, ['#ffcf3a', '#ff5a2a', '#ffe8b0'], { f: 4, r: .07, v: 1.5, vy: .9, on: .7, gi: 7, ad: .5 }], [12, ['#ff8a1a', '#ffd04a'], { r: .05, v: 1.1, vy: 1.3, on: .5 }]] },
  teo: { c: '#6aff2a', e: [[12, ['#a8ff5a', '#4ad82a'], { r: .055, v: 1.6, vy: .5, on: 1 }], [10, '#2a7a1a', { r: .17, r1: .55, v: 1.4, vy: .5, a: .42 }]] },
  pingo: { c: '#2aa0ff', e: [[14, ['#7ad8ff', '#d8f6ff'], { f: 2, r: .06, v: 1.4, vy: .9, on: .3 }], [12, '#4ab8ff', { r: .055, v: .9, vy: 1.6, g: 5, vh: .9 }]] },
  bolota: { c: '#b45aff', e: [[14, ['#7a2ad0', '#ff6ad8', '#c77cff'], { r: .2, r1: .42, v: 1.4, vy: .8, a: .5 }], [7, '#ffb0f0', { f: 3, r: .11, v: 1.2, vy: .6, on: .5, gi: 4 }]] },
  lucky: { c: '#b06aff', e: [[14, ['#b8ff3a', '#ffe08a', '#6ad88a'], { f: 3, r: .1, v: 1.3, vy: .7, on: .6, gi: 5 }], [10, '#5a2a9a', { r: .16, r1: .5, v: 1.3, vy: .7, a: .42 }]] },
  luckyvila: { c: '#b04aff', t: 1.2, e: [[15, ['#c07aff', '#a8ff3a'], { f: 1, r: .1, v: 1.4, vy: .5, on: .7, gi: 4, ad: .6 }], [13, ['#3a1a6a', '#5a2a8a'], { r: .22, r1: .7, v: 1.4, vy: .7, a: .45 }]] },
  ziper: { c: '#ff6a1a', t: 1.2, e: [[14, ['#ffb03a', '#ff4a1a'], { f: 3, r: .10, v: .7, vy: .6, vh: 1 }], [13, ['#5a1a6a', '#a0281a'], { r: .22, r1: .7, v: 1.4, vy: .8, a: .45 }]] },
  bambo: { c: '#ff3a6a', t: 1.16, e: [[14, ['#ff5a8a', '#ff8a2a'], { f: 5, r: .12, v: .4, vy: .4, vh: 2.2 }], [13, ['#6a1a4a', '#3a1a5a'], { r: .22, r1: .7, v: 1.4, vy: .8, a: .45 }]] },
  bolha: { c: '#7aff3a', t: 1.22, e: [[13, ['#8aff4a', '#d0ff9a'], { f: 2, r: .09, v: 1.6, vy: .8, on: .4 }], [12, '#6ae02a', { r: .05, v: .9, vy: .2, g: 5 }], [8, '#3a1a6a', { r: .2, r1: .65, v: 1.3, vy: .6, a: .42 }]] },
  brasa: { c: '#2a8aff', t: 1.22, e: [[20, ['#4ab8ff', '#d0f4ff', '#2a5aff'], { r: .22, r1: .03, v: .8, vy: 1.7, on: .4, a: .75 }], [10, '#9ae0ff', { r: .04, v: 1.4, vy: 1.6, on: .9 }]] },
  pita: { c: '#9aff2a', t: 1.22, e: [[13, ['#b0ff3a', '#c05aff'], { f: 1, r: .09, v: 1.4, vy: .4, on: .7, gi: 4, ad: .5 }], [12, ['#4a1a6a', '#5a9a1a'], { r: .2, r1: .65, v: 1.3, vy: .6, a: .42 }]] },
  pix: { c: '#1ae0ff', t: 1.2, e: [[20, ['#3af0ff', '#8a4aff', '#ff3ad0'], { f: 4, r: .08, v: .6, vy: .2, vh: 1.6 }], [8, '#1a4a9a', { r: .18, r1: .5, v: 1.1, vy: .6, a: .4 }]] },
  tufo: { c: '#ff2a4a', t: 1.24, e: [[12, ['#ff4a5a', '#ff9a8a'], { r: .05, v: 1.5, vy: .9, on: .7 }], [15, ['#2a1a4a', '#5a1a3a'], { r: .3, r1: .9, v: 1.6, vy: .5, a: .5 }]] },
  volt: { c: '#2ac0ff', t: 1.24, e: [[24, ['#8af0ff', '#fff', '#4a9aff'], { f: 5, r: .2, v: .24, vy: 0, vh: 5 }], [9, '#1a4a9a', { r: .16, r1: .5, v: 1, vy: .8, a: .4 }]] }
};
const _pn = new V3();
function efeitoNoite(r, dt) {
  if (!r.root.visible || !r.malha.visible || r.semFx) return; r.malha.getWorldPosition(_pn); const D = _pn.distanceTo(cam.position); if (D > 30) return;
  const k = dt * (leve ? .8 : 1.5) * (D > 14 ? .5 : 1), R = Math.random;
  for (const [taxa, cor, o] of r.sombrio.e) for (let n = taxa * k; n > 0; n--) if (n >= 1 || R() < n) { const p = r.ponto(_pn), h = o.vh || .25; Par.solta(p.x, p.y, p.z, (R() - .5) * h * 2, (o.vy || 0) * (.6 + R() * .8) + (o.f === 5 ? (R() - .5) * h : 0), (R() - .5) * h * 2, Array.isArray(cor) ? cor[R() * cor.length | 0] : cor, o); }
}
