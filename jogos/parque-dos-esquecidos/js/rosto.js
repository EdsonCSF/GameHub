// Rosto do herói no canto da tela: reage por alguns segundos ao que acontece e depois volta ao normal
// Expressões da folha: 0 neutro, 1 piscando, 2 sorrindo, 3 assustado, 4 com medo, 5 com dor, 6 bravo, 7 concentrado, 8 comemorando
const REACAO = { // força (a maior vence), cor do anel e a sequência [rosto, segundos]
  dano: [9, '#ff4a4a', [[5, 1.7], [4, 1.4]]], noite: [8, '#a86aff', [[4, 0.8], [6, 1.2]]], especial: [7, '#ffd23a', [[7, 0.6], [6, 1.4], [8, 1.2]]], ataque: [6, '#ff9a2e', [[6, 2]]], volta: [6, '#8affd0', [[3, 1], [7, 1.2]]],
  visto: [5, '#ff7a5a', [[3, 1.5]]], festa: [5, '#66ff9e', [[8, 2.8]]], cura: [4, '#ff8ab0', [[8, 1.8]]], item: [3, '#6ae0ff', [[2, 1.5]]], ganho: [2, '#ffd98a', [[2, 1.2]]], cansou: [3, '#c8d4e0', [[7, 2.1]]]
};
const Rosto = {
  // troca de expressão com passagem suave: a cara antiga some por cima da nova
  mostra(k, n, d = 320) {
    const e = hE.c; if (e.k === k && e.n === n) return; let v = e.firstElementChild; if (!v) { v = document.createElement('i'); e.append(v); }
    if (e.k !== undefined) { for (const q of ['backgroundImage', 'backgroundPosition', 'backgroundSize']) v.style[q] = e.style[q]; v.getAnimations().forEach(a => a.cancel()); v.animate([{ opacity: 1 }, { opacity: 0 }], { duration: d, easing: 'ease-in-out' }); } cara(e, k, n);
  },
  zera() { this.fila = []; this.forca = 0; this.a = null; this.parado = 0; const e = $('#vida'); e.classList.remove('reage', 'foge'); e.style.removeProperty('--anel'); },
  faz(q) {
    const [f, cor, s] = REACAO[q]; if (this.fila.length && f < this.forca) return; this.fila = s.map(x => [...x]); this.forca = f;
    const e = $('#vida'); e.style.setProperty('--anel', cor); e.classList.remove('reage'); void e.offsetWidth; e.classList.add('reage');
  },
  // compara o estado de agora com o do quadro anterior e escolhe a reação
  olha(caca) {
    const R = J.run, n = { run: R, vida: R.vida, ing: R.ing, itens: R.itens.filter(Boolean), cd: P.cd, tre: J.trevas > 0, alegre: J.alegre > 0, tonto: J.vil.filter(v => v.s === 'tonto').length, caca, cansado: P.cansado > 0, frag: dados.frag.length }, a = this.a; this.a = n;
    if (!a) return; if (a.run !== R) { this.zera(); this.a = n; return; }
    if (n.ing > a.ing || n.frag > a.frag) this.faz('ganho'); if (n.itens.length > a.itens.length) this.faz('item'); if (n.itens.length < a.itens.length) this.faz('item');
    if (n.cansado && !a.cansado) this.faz('cansou'); if (n.vida > a.vida) this.faz('cura'); if (n.caca && !a.caca) this.faz('visto'); if (n.alegre && !a.alegre) this.faz('festa'); if (n.tonto > a.tonto) this.faz('ataque');
    if (n.cd > a.cd + 1) this.faz('especial'); if (!n.tre && a.tre) this.faz('volta'); if (n.tre && !a.tre) this.faz('noite'); if (n.vida < a.vida) this.faz('dano');
  },
  passo(caca = false, suspeita = 0) {
    const t = J.t, dt = Math.min(.1, Math.max(0, t - (this.t ?? t))), k = J.run.cara || J.run.h; this.t = t; this.fila ||= []; this.olha(caca); $('#vida').classList.toggle('foge', !!caca);
    this.parado = Math.hypot(P.vx, P.vz) > .3 || caca || Mini.ativo ? 0 : (this.parado || 0) + dt;
    const viu = J.vil.some(v => !v.calmo && v.s !== 'oculto' && v.s !== 'tonto' && (v.d || 99) < 11 && J.M.raio(P.x, 1.2, P.z, v.x, 1.2, v.z, 0, .9) > .95); // o vilão está perto e à vista, mesmo sem ter notado o herói
    const f = this.fila[0]; if (f && (f[1] -= dt) <= 0) { this.fila.shift(); if (!this.fila.length) { this.forca = 0; $('#vida').classList.remove('reage'); } }
    if (this.fila.length && (!(J.trevas > 0) || this.forca === 8)) return this.mostra(k, this.fila[0][0], this.forca === 9 ? 180 : 280);
    if (J.trevas > 0) return this.mostra(k + '-noite', -1);
    const q = this.parado % 16; // parado: pisca, sorri e tira um cochilo
    this.mostra(k, P.reparo || Mini.ativo ? 7 : caca || P.esc ? 4 : suspeita > .25 || viu ? 3 : t % 6 < .8 ? 1 : this.parado > 5 && q > 5 && q < 8 ? 2 : this.parado > 5 && q > 11 && q < 14.5 ? 7 : J.run.vida === 1 && J.run.max && J.modo !== 'lobby' ? 4 : 0);
  }
};
