// Modo Depois da Meia-Noite: você já começa na versão da meia-noite e precisa acalmar todos os vilões antes de a lua se pôr
'use strict';
const Lua = {
  CHEIA: 100, INICIO: 80, GANHO: 11, // segundos de lua: máximo, no começo da noite e por vilão acalmado
  proxima() { return (dados.luas && dados.luas.n) || 1; },
  // vilões e enfurecidos de cada onda
  ondas(n) { return [[2, 0], [3, 1], [3, 2]].map(([v, b], i) => { const q = Math.min(4, v + (n > 1 && i ? 1 : 0)); return { q, b: Math.min(q, b + (n / 3 | 0) * (i ? 1 : 0)) }; }); },
  novo() { Perfil.partida(J.heroi); const v = FICHA[J.heroi].vida; J.run = { modo: 'meia', n: this.proxima(), h: J.heroi, up: {}, vida: v, max: v, ing: 0, itens: levaMala(), segunda: false, cons: 0, salvos: 0, seed: 1 + (Math.random() * 1e9 | 0) }; this.entra(); },
  async entra() {
    const R = J.run, T = ORDEM[(R.n + 1) % ORDEM.length], ate = (p, s) => Promise.race([p, new Promise(f => setTimeout(f, s * 1000))]); cam.clearViewOffset(); J.fase = 'carga'; for (const q of ['#cartao', '#hud']) $(q).hidden = true;
    $('#carga b').textContent = 'Depois da Meia-Noite • Noite ' + R.n; $('#carga').style.backgroundImage = 'linear-gradient(#050a1a55,#050a1acc),url(img/modos/meia.webp?v=1)'; $('#carga').classList.remove('some'); for (const f of FOLHAS) pintura('fx/' + f);
    this.turma = Object.keys(VILAO).filter(k => k !== 'tufo').sort(() => Math.random() - .5).slice(0, 4); this.fila = this.ondas(R.n); this.total = this.fila.reduce((s, o) => s + o.q, 0); this.onda = -1; this.resta = 0; this.lua = this.INICIO; this.bt = this.cdB = 0; this.espera = 0; this.velho = 0;
    Som.elenco(R.h, this.turma); await ate(Promise.all([Pecas.carrega(), PIN.estacao(T), boneco(corpo(R.h)).catch(() => { }), boneco(R.h + '-noite').catch(() => { }), ...this.turma.slice(0, this.fila[0].q).flatMap(k => [k, k + '-noite']).map(k => boneco(k).catch(() => { }))]), 14);
    if (J.modo !== 'meia' || J.run !== R) return; montaEstacao(); J.tema = T; for (const k of this.turma) { boneco(k).catch(() => { }); boneco(k + '-noite').catch(() => { }); }
    J.meia = true; J.nv = 1; noite(1); for (const c of J.coisas) if (c.t === 'ger') { Noite.acende.call({ conta() { } }, c, true); J.M.zonas[c.i].value = 1; } J.fase = 'intro'; quadro(0, 1); this.apresenta(); $('#carga').classList.add('some');
  },
  apresenta() {
    const R = J.run; $('#cartao').style.setProperty('--capa', 'url(img/modos/meia.webp?v=1)');
    cartao(`<div class="cx vilao noite"><i></i><div class="cx"><h3>${TEMAS[J.tema].nome}</h3><h2>Noite ${R.n}</h2><ul><li><b>Você é quem caça.</b> Encoste nos vilões para acalmar os ${this.total}, em 3 ondas.</li><li><b>A lua é o seu tempo.</b> Cada vilão acalmado devolve ${this.GANHO} segundos.</li><li><b>Enfurecidos</b> têm brilho vermelho e atacam. Deixe tontos com o bote ou o especial, depois encoste.</li><li><b>Bote:</b> toque na lua para avançar.</li></ul><div class="linha"><button class="cta">Uivar para a lua</button></div></div></div>`, c => c.querySelector('.cta').onclick = () => { Som.liga(); c.hidden = true; comeca(); Trevas.vira(true); J.trevas = Trevas.DUR; this.chama(); });
  },
  // ---------- ondas ----------
  chama() {
    const o = this.fila[++this.onda], M = J.M; this.resta = o.q; this.espera = 0;
    this.turma.slice().sort(() => Math.random() - .5).slice(0, o.q).forEach((k, i) => {
      const v = new Vilao(k, i % 3); let p = null; for (let t = 0; t < 40 && !p; t++) { const x = (Math.random() - .5) * 96, z = (Math.random() - .5) * 92 - 2, d = Math.hypot(x - P.x, z - P.z), q = M.pos(M.perto(x, z, M.alc)); if (d > 18 && d < 40 && !J.vil.some(w => Math.hypot(w.x - q[0], w.z - q[1]) < 9)) p = q; } if (p) { v.x = p[0]; v.z = p[1]; }
      v.bravo = i < o.b; v.ir = 3 + i * 2; v.muda('ronda'); v.põe(); J.vil.push(v); marca(v, 'olho', v.bravo ? '#ff5a5a' : '#e6a8ff', 1e9); Par.nuvem(18, v.x, 1.2, v.z, 3, [v.bravo ? '#ff4a4a' : '#a04aff', '#2a0a48'], { r: .3, r1: .05, v: 1, at: 1.5, ad: .5 });
    });
    Som.fx(this.onda ? 'trovao' : 'sino', .7); setTimeout(() => { if (J.modo === 'meia' && J.fase === 'jogo') avisa(`Onda ${this.onda + 1} de ${this.fila.length}`, o.b ? `${o.q} vilões, ${o.b} ${o.b > 1 ? 'enfurecidos' : 'enfurecido'}.` : `${o.q} vilões. Corra atrás deles!`, 2.8); }, this.onda ? 0 : 1600); J.rotaT = 0;
  },
  acalmou(v) {
    v.bravo = false; v.vai_ = 1.7; v.rig.tint.value.setRGB(1, 1, 1); this.resta--; this.lua = Math.min(this.CHEIA, this.lua + this.GANHO); J.rotaT = 0;
    avisa(`${FICHAV[v.k].nome} lembrou quem era!`, this.resta ? `Mais ${this.GANHO} segundos de lua. ${this.resta > 1 ? 'Faltam ' + this.resta : 'Falta 1'} nesta onda.` : 'Onda completa!', 2); if (!this.resta) { this.espera = 2.6; Som.fx('certo'); }
  },
  passo(dt) {
    if ((this.lua -= this.espera > 0 ? 0 : dt) <= 0) { this.lua = 0; return fim('A lua se pôs'); }
    if (this.lua < 15 && Math.ceil(this.lua) !== this.velho) { this.velho = Math.ceil(this.lua); Som.fx('tecla', 3); if (this.velho === 15) avisa('A lua está baixando!', 'Acalme um vilão para ganhar tempo.', 2.2); }
    for (const v of J.vil.slice()) {
      if (v.vai_) { if ((v.vai_ -= dt) <= 0) { Par.nuvem(26, v.x, 1.3, v.z, 4, ['#ffe08a', '#8affd8', '#fff'], { f: 3, r: .16, v: 1, sobe: 1 }); v.rig.root.removeFromParent(); const i = J.rigs.indexOf(v.rig); i >= 0 && J.rigs.splice(i, 1); descartar(v.rig.root); J.vil.splice(J.vil.indexOf(v), 1); } continue; }
      if (!v.bravo) continue; const d = Math.hypot(v.x - P.x, v.z - P.z); v.rig.tint.value.setRGB(1.35 + .2 * Math.sin(J.t * 7), .72, .72); if (Math.random() < dt * 12) Par.solta(v.x + (Math.random() - .5) * .9, v.y + .4 + Math.random() * 1.8, v.z + (Math.random() - .5) * .9, 0, .9, 0, '#ff4a3a', { f: 3, r: .15, r1: .03, v: .7 });
      if (v.s === 'tonto') { if (d < 1.95) Trevas.acalma(v); continue; }
      if ((v.ir -= dt) < 0) { v.ir = 7; if (v.s === 'ronda' || v.s === 'procura') { v.muda('investiga', 12); v.ax = P.x; v.az = P.z; } } // o enfurecido vem atrás, mesmo sem ver
    }
    if (this.espera > 0 && (this.espera -= dt) <= 0) this.onda + 1 < this.fila.length ? this.chama() : this.venceu();
  },
  // no lugar da regra de Trevas: a transformação dura a partida inteira
  trevas(dt) {
    J.trevas = Math.max(.6, Trevas.DUR * this.lua / this.CHEIA); P.fol = Math.min(100, P.fol + dt * 30); if (P.cd > 0) P.cd = Math.max(0, P.cd - dt * .6); this.cdB = Math.max(0, this.cdB - dt);
    if (this.bt > 0) {
      this.bt -= dt; if (P.presa > 0 || P.choque > 0 || P.rebob) { this.bt = 0; return; } const s = Math.sin(this.by), c = Math.cos(this.by); J.M.mover(P, s * 19 * dt, c * 19 * dt, .34, P.y, P.invis); P.yaw = this.by;
      for (let i = 0; i < 2; i++) Par.solta(P.x - s * .4, P.y + .4 + Math.random() * 1.4, P.z - c * .4, -s, 0, -c, [NOITE[J.run.h].c, '#a04aff'][i], { r: .3, r1: .05, v: .5, a: .8 });
      for (const v of J.vil) if (!v.calmo && v.s !== 'tonto' && v.y < 1.6 && Math.hypot(v.x - P.x, v.z - P.z) < 2) { if (v.bravo) { v.tonto(3.2); P.inv = Math.max(P.inv, .5); treme(.4); Som.fx('impacto'); faisca(v.x, 1.3, v.z, '#ff8a5a', 20, 5); this.bt = 0; avisa('Ficou tonto!', 'Encoste agora.', 1.2); } else Trevas.acalma(v); }
    }
  },
  bote() {
    if (J.fase !== 'jogo' || J.pausa || P.presa > 0 || P.choque > 0 || P.rebob) return; if (this.cdB > 0) return Som.fx('erro'); this.cdB = 3.5; this.bt = .34; const m = Math.hypot(P.vx, P.vz) > 1; let y = m ? Math.atan2(P.vx, P.vz) : camYaw, b = 9; // mira de leve em quem está quase na frente
    for (const v of J.vil) { if (v.calmo) continue; const d = Math.hypot(v.x - P.x, v.z - P.z), a = Math.atan2(v.x - P.x, v.z - P.z); if (d < b && Math.abs(angDiff(y, a)) < .7) { b = d; this.alvo = a; } } this.by = b < 9 ? this.alvo : y; Som.fx('fantasma', .7); chaoFx(P.x, P.z, 2.4, '#a04aff', 1, .5); if (navigator.vibrate) try { navigator.vibrate(30); } catch (e) { }
  },
  antidoto() { this.lua = Math.min(this.CHEIA, this.lua + 20); Som.fx('mariposa'); folhaFx('cristal', P.x, 1.2, P.z, 3, .9, { seg: P }); avisa('A lua subiu de novo', 'Mais 20 segundos.', 1.6); return true; },
  // ---------- tela ----------
  alvos() { return J.vil.filter(v => !v.calmo).sort((a, b) => (a.d || 99) - (b.d || 99)).slice(0, 2); },
  hud(e) {
    põe(e.h, Math.ceil(this.lua) + ' s'); põe(e.t, `${J.salvos || 0}/${this.total}`); põe($('#fus'), `Onda ${Math.max(1, this.onda + 1)}/${this.fila.length}`); e.o.classList.toggle('perto', this.lua < 15);
    e.m.classList.toggle('pronta', this.cdB <= 0); e.m.classList.remove('dorme'); e.m.style.setProperty('--q', (1 - this.cdB / 3.5) * 100 + '%'); põe(e.mt, this.cdB > 0 ? Math.ceil(this.cdB) + '' : 'Bote');
  },
  // ---------- fim ----------
  venceu() {
    const R = J.run, q = 15 + R.n * 5, D = dados.luas = dados.luas || {}; J.fase = 'aurora'; $('#hud').hidden = true; for (const o of J.trilha || []) o.visible = false; ganha(q); Perfil.soma('luas', 60); D.rec = Math.max(D.rec || 0, R.n); D.n = R.n + 1; salva(); Som.modo = 'viagem'; Som.fx('vitoria'); setTimeout(() => Som.voz('vitoria'), 700); Par.nuvem(50, P.x, 1.6, P.z, 6, ['#ffe08a', '#c88aff', '#fff'], { f: 3, r: .2, v: 1.6, sobe: 1 });
    let t = 0, ok = 0; const y0 = P.yaw; J.cena = dt => { t += dt; P.rig.anima(dt, { v: 0, pose: POSES[R.h] }); P.rig.root.visible = true; const a = y0 + .5 - t * .12, r = Math.max(2, 3.6 * J.M.raio(P.x, P.y + 1.7, P.z, P.x + Math.sin(a) * 4, P.y + 1.7, P.z + Math.cos(a) * 4, .2)); cam.position.set(P.x + Math.sin(a) * r, P.y + 1.7, P.z + Math.cos(a) * r); cam.lookAt(P.x, P.y + 1.1, P.z); U.uFP.value.copy(cam.position); U.uFD.value.set(-Math.sin(a), -.15, -Math.cos(a)).normalize(); U.uFC.value.set(.9, .7, 1); J.M.luzes(P.x, P.z); J.M.corta(P.x, P.z, D_VER); if (t > 1.8 && !ok) { ok = 1; this.placar('O parque acordou!', `Todos lembraram quem eram na noite ${R.n}. Você ganhou ${q} ingressos e ${PAGA_MODO.luas} estrelas.`, `Noite ${R.n + 1}`); } };
  },
  fim(t) { const R = J.run; J.fase = 'fim'; Mini.fecha(); this.placar(t, `Faltou acalmar ${this.total - (J.salvos || 0)} de ${this.total} vilões na noite ${R.n}.`, 'Tentar de novo'); },
  placar(t, p, b) { placarModo(this, t, p, b, [[`${J.salvos || 0}/${this.total}`, 'vilões acalmados'], [Math.ceil(this.lua), 'segundos de lua'], [J.run.ing, 'ingressos']]); }
};
// cartão de fim dos modos por rodada: três números, jogar de novo ou voltar ao lobby
function placarModo(M, t, p, b, nums) {
  document.body.classList.remove('trevas', 'quase'); document.body.classList.add('oculta'); Som.modo = 'menu'; J.marcas = []; $('#marcas').innerHTML = ''; salva();
  cartao(`<div class="cx"><h2>${t}</h2><p>${p}</p><div class="nums">${nums.map(([n, q]) => `<span><b>${n}</b>${q}</span>`).join('')}</div><div class="linha"><button class="cta">${b}</button><button class="sec">Voltar ao lobby</button></div></div>`, c => { c.querySelector('.cta').onclick = () => { Som.fx('clique'); M.novo(); }; c.querySelector('.sec').onclick = () => { Som.fx('clique'); limpa(); J.M = null; Lobby.entra(); }; }, 'viaja');
}
