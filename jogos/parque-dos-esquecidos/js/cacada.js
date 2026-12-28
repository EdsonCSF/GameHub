// Modo Caçada: você controla um vilão e pega os personagens antes de eles ligarem os geradores e fugirem de trem
'use strict';
const PODER_V = { // especial de cada vilão: tipo do efeito, nome, explicação e cor
  ziper: ['veloz', 'Disparada', 'Corre muito mais rápido por 5 segundos, sem cansar.', '#ffc04a'],
  bambo: ['salto', 'Salto de mola', 'Pula por cima dos obstáculos e cai bem à frente.', '#c8e06a'],
  volt: ['prende', 'Descarga', 'Paralisa por 3 segundos quem estiver a até 11 metros.', '#ffe04a'],
  pix: ['some', 'Falha na imagem', 'Ninguém percebe você por 7 segundos.', '#6ae0ff'],
  bolha: ['prende', 'Bolhas grudentas', 'Prende por 3 segundos quem estiver a até 11 metros.', '#ff8ad0'],
  brasa: ['veloz', 'Rastro de brasa', 'Corre muito mais rápido por 5 segundos, sem cansar.', '#ff7a3a'],
  pita: ['salto', 'Bote do poste', 'Pula por cima dos obstáculos e cai bem à frente.', '#a8e06a'],
  luckyvila: ['chapeu', 'Chapéu voador', 'O chapéu voa até quem estiver à vista e o paralisa por 3 segundos.', '#ffb04a']
};
const Cacada = {
  proxima() { return (dados.cacada && dados.cacada.n) || 1; },
  regra(n) { const t = Math.min(6, 3 + (n / 2 | 0)); return { total: t, meta: t < 4 ? 2 : t - 1, ger: Math.min(7, 4 + (n / 2 | 0)), obra: 34 - Math.min(10, n), vel: Math.min(5.7, 5 + n * .1) }; }, // obra: segundos para ligar um gerador
  novo() { Perfil.partida(J.heroi); const D = dados.cacada = dados.cacada || {}, v = PODER_V[D.v] ? D.v : 'ziper'; J.run = { modo: 'cacada', n: this.proxima(), h: J.heroi, cara: v, up: {}, vida: 0, max: 0, ing: 0, itens: [], segunda: false, cons: 0, salvos: 0, seed: 1 + (Math.random() * 1e9 | 0) }; this.k = v; this.entra(); },
  async entra() {
    const R = J.run, T = ORDEM[R.n % ORDEM.length]; cam.clearViewOffset(); J.fase = 'carga'; for (const q of ['#cartao', '#hud']) $(q).hidden = true;
    $('#carga b').textContent = 'Caçada • Rodada ' + R.n; $('#carga').style.backgroundImage = 'linear-gradient(#050a1a55,#050a1acc),url(img/modos/cacada.webp?v=1)'; $('#carga').classList.remove('some'); for (const f of FOLHAS) pintura('fx/' + f);
    const G = this.g = this.regra(R.n); this.pegos = this.salvos = this.prontos = 0; this.fuga = 0; this.cdB = this.bt = this.vz = this.oculto = this.tD = 0; this.virou = false; const quem = HEROIS.slice().sort(() => Math.random() - .5).slice(0, G.total);
    Som.elenco(quem[0], [this.k]); Som.prepara(quem.flatMap(k => [`voz-${k}-susto`, `voz-${k}-dor`])); await Promise.race([Promise.all([Pecas.carrega(), PIN.estacao(T), ...[this.k, ...quem].map(k => boneco(k).catch(() => { }))]), new Promise(f => setTimeout(f, 16000))]);
    if (J.modo !== 'cacada' || J.run !== R) return; montaEstacao(); J.tema = T; for (const c of J.coisas.slice()) { if (c.t === 'item') some(c); if (c.t === 'arm') c.txt = 'Abrir armário'; if (c.t === 'ger') { c.txt = 'Sabotar'; c.q = 0; } }
    this.veste(this.k); this.espalha(quem); J.fase = 'intro'; quadro(0, 1); this.apresenta(); $('#carga').classList.add('some');
  },
  veste(k) { this.k = J.run.cara = dados.cacada.v = k; P.rig.veste(k); P.f = { ...FICHA[J.run.h], vel: .93 + (VELV[k][1] - 3.9) * .055, fol: 1.15, fur: 1, faro: 0, cd: 16, poder: PODER_V[k][1] }; const f = $('#retrato').style; f.backgroundImage = `url(img/poderes/${k}.webp?v=1)`; f.backgroundSize = ''; $('#t-poder').setAttribute('aria-label', FICHAV[k].nome + ' • ' + PODER_V[k][1]); $('#t-poder').title = PODER_V[k][1] + ' • Q'; boneco(k + '-noite').catch(() => { }); Som.prepara(['achou', 'ataque', 'tonto'].map(x => `voz-${k}-${x}`)); },
  apresenta() {
    const G = this.g, txt = k => `<b>${FICHAV[k].nome}, ${PODER_V[k][1]}.</b> ${PODER_V[k][2]}`; $('#cartao').style.setProperty('--capa', 'url(img/modos/cacada.webp?v=1)');
    cartao(`<div class="cx vilao noite"><i></i><div class="cx"><h3>${TEMAS[J.tema].nome}</h3><h2>Rodada ${J.run.n}</h2><p>Agora o vilão é você. Pegue pelo menos <b>${G.meta} de ${G.total}</b> personagens antes que eles liguem os ${G.ger} geradores e fujam no trem.</p><div class="pegam">${Object.keys(PODER_V).map(k => `<button data-k="${k}" class="${k === this.k ? 'on' : ''}" aria-label="${FICHAV[k].nome}" style="background-image:url(img/rostos/${k}.webp?v=2)"></button>`).join('')}</div><p class="pv">${txt(this.k)}</p><div class="linha"><button class="cta">Começar a caçada</button></div></div></div>`, c => {
      c.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { Som.liga(); Som.fx('clique'); this.veste(b.dataset.k); c.querySelectorAll('[data-k]').forEach(q => q.classList.toggle('on', q === b)); c.querySelector('.pv').innerHTML = txt(this.k); Som.fx('voz_' + this.k); });
      c.querySelector('.cta').onclick = () => { Som.liga(); salva(); c.hidden = true; comeca(); Som.fx('sirene', .5); avisa('A caçada começou!', 'Os ícones mostram onde estão consertando.', 3); };
    });
  },
  // ---------- personagens do computador ----------
  espalha(quem) {
    const M = J.M, G = J.coisas.filter(c => c.t === 'ger'); this.turma = quem.map((k, i) => { const g = G[i % G.length], p = M.pos(M.perto(g.fx + (Math.random() - .5) * 14, g.fz + (Math.random() - .5) * 14, M.alc)), a = { k, e: { v: 0 }, x: p[0], z: p[1], y: 0, yaw: Math.random() * TAU, s: 'vai', st: 0, ct: 0, cam: null, lento: 0, fol: 1, medo: 0 }; a.rig = rig(() => new Boneco(k, { sombra: .5, pele: pele(k) })); a.d = Math.hypot(a.x - P.x, a.z - P.z); Esconde.põe(a); return a; });
  },
  muda(a, s) { a.s = s; a.st = 0; a.cam = null; a.ct = 0; a.dest = null; if (s !== 'conserta') a.e.agacha = false; },
  ativos() { return this.turma.filter(a => a.s !== 'pego' && a.s !== 'fora'); },
  // percebe o vilão: de perto sempre; de longe só com a visão livre, e menos se ele estiver agachado
  nota(a) { if (this.oculto > 0) return a.d < 1.6; const r = P.agacha ? 5 : P.corre ? 14 : 10; return a.d < (P.agacha ? 2.2 : 4) || a.d < r && J.M.raio(a.x, 1.3, a.z, P.x, 1.4, P.z, 0, .8) >= 1; },
  heroi(a, dt) {
    const M = J.M, G = this.g; a.st += dt; a.d = Math.hypot(a.x - P.x, a.z - P.z); const vai = (x, z, v, r) => Vilao.prototype.vai.call(a, x, z, v, dt, r);
    if (a.s === 'fora') return; if (a.s === 'pego') { a.e.v = 0; a.y = 0; if (a.st > 1.3) { a.s = 'fora'; a.rig.root.visible = false; Par.nuvem(24, a.x, 1.2, a.z, 3.4, ['#a04aff', '#ffe08a'], { f: 3, r: .18, v: .9, sobe: 1 }); } else a.rig.anima(dt, a.e); return; }
    const alc = this.bt > 0 ? 2 : 1.4; if (a.s !== 'arm' && a.d < alc && P.y < 2.2 && M.raio(P.x, 1, P.z, a.x, 1, a.z, 0, .8) * a.d > a.d - .5) return this.pega(a);
    if (a.preso > 0) { a.preso -= dt; a.e.v = 0; if (Math.random() < dt * 14) Par.solta(a.x + (Math.random() - .5), a.y + .4 + Math.random() * 1.4, a.z + (Math.random() - .5), 0, .5, 0, PODER_V[this.k][3], { f: 3, r: .14, v: .5 }); Esconde.põe(a); a.rig.anima(dt, a.e); return; }
    const corre = this.fuga > 0 && this.fuga < 14; if (corre && a.s !== 'trem') { if (a.arm) { a.arm.quem = null; a.arm = null; } this.muda(a, 'trem'); } // o trem vai partir: todos arriscam a corrida
    for (const b of this.turma) if (b !== a && b.s !== 'fora' && b.s !== 'arm' && a.s !== 'arm') { const x = a.x - b.x, z = a.z - b.z, q = Math.hypot(x, z); if (q < 1) M.mover(a, (q ? x / q : 1) * dt * 1.6, (q ? z / q : 0) * dt * 1.6, .3, a.y, false); }
    const v = !corre && a.s !== 'arm' && this.nota(a); a.medo = v ? a.medo + dt : Math.max(0, a.medo - dt * .4);
    if (v && a.medo > .35 && a.s !== 'foge') { this.muda(a, 'foge'); a.visto = 0; if (a.d < 24 && J.t - (this.gr || -9) > 1.6) { this.gr = J.t; Som.solta('voz-' + a.k + '-susto', .7, Som.lugar(a.x, a.z)); } Par.nuvem(5, a.x, 2.1, a.z, 1.2, '#ffe08a', { f: 3, r: .15, v: .6, sobe: 1 }); }
    const passo = .955 + FICHA[a.k].at[2] * .015; // quem é mais veloz na ficha também foge melhor aqui
    a.fol = Math.min(1, a.fol + (a.s === 'foge' ? -dt / (6.5 * FICHA[a.k].fol / 1.3) : dt / 7)); a.e.corre = a.s === 'foge' || a.s === 'trem';
    if (a.s === 'foge') {
      a.visto = v ? 0 : (a.visto || 0) + dt; if (a.fol <= 0) a.cansa = 3; a.cansa = Math.max(0, (a.cansa || 0) - dt);
      if (!v && a.visto > .8 && !a.arm && a.d > 5) { const c = J.coisas.find(c => c.t === 'arm' && !c.quem && Math.hypot(c.x - a.x, c.z - a.z) < 8 && Math.hypot(c.x - P.x, c.z - P.z) > 6); if (c && Math.random() < .5) { c.quem = a; a.arm = c; } else a.visto = Math.max(a.visto, .8); }
      if (a.arm) { const c = a.arm; if (v && a.d < 7) { c.quem = a.arm = null; a.dest = null; } else if (vai(c.x + Math.sin(c.ry) * 1.1, c.z + Math.cos(c.ry) * 1.1, G.vel * passo, .3)) { this.muda(a, 'arm'); a.rig.root.visible = false; a.fica = 6 + Math.random() * 5; Som.solta('armario', .3, Som.lugar(a.x, a.z)); return; } }
      else {
        if (a.visto > 3.2) return this.muda(a, this.fuga ? 'trem' : 'vai');
        if (!a.dest || (a.ft = (a.ft || 0) - dt) < 0) { a.ft = 1.5; let m = -1e9; const a0 = Math.atan2(a.x - P.x, a.z - P.z); for (let i = 0; i < 11; i++) { const g = a0 + (i - 5) * .45, q = 9 + i % 3 * 4, x = a.x + Math.sin(g) * q, z = a.z + Math.cos(g) * q, c = M.cel(x, z); if (Math.abs(x) > 50 || Math.abs(z) > 50 || c < 0 || !M.alc[c]) continue; const n = Math.hypot(x - P.x, z - P.z) - Math.abs(i - 5) + Math.random() * 3; if (n > m) { m = n; a.dest = [x, z]; } } a.dest ||= M.pos(M.perto((Math.random() - .5) * 80, (Math.random() - .5) * 80, M.alc)); a.cam = null; }
        if (vai(a.dest[0], a.dest[1], a.cansa > 0 ? 3.7 : G.vel * passo)) a.dest = null;
      }
    } else if (a.s === 'arm') { if (a.st > a.fica && a.d > 6) { a.arm.quem = null; a.arm = null; a.rig.root.visible = true; this.muda(a, this.fuga ? 'trem' : 'vai'); } return; }
    else if (a.s === 'trem') { if (vai(0, 50.5, G.vel * passo * .94, .6)) { this.salvos++; a.s = 'fora'; a.rig.root.visible = false; Som.fx('apito', .5); avisa(`${FICHA[a.k].nome} subiu no trem!`, '', 1.6); return; } }
    else {
      let g = a.gen; if (!g || g.ok) { g = a.gen = J.coisas.filter(c => c.t === 'ger' && !c.ok).map(c => [Math.hypot(c.x - a.x, c.z - a.z) + 26 * this.turma.filter(b => b !== a && b.gen === c && b.s !== 'fora' && b.s !== 'pego').length - c.q * .8, c]).sort((x, y) => x[0] - y[0])[0]?.[1]; this.muda(a, 'vai'); if (!g) return; }
      if (a.s === 'vai') { if (vai(g.fx, g.fz, 3.6, .2)) this.muda(a, 'conserta'); }
      else { a.e.v = 0; a.e.agacha = true; a.yaw += angDiff(a.yaw, Math.atan2(g.x - a.x, g.z - a.z)) * Math.min(1, dt * 8); g.q += dt * (.85 + FICHA[a.k].rep * .05); g.vivo = .4; if (Math.random() < dt * 5) Par.solta(g.x, 1.3 + Math.random() * .6, g.z, (Math.random() - .5) * 3, 2, (Math.random() - .5) * 3, '#ffd070', { f: 5, r: .1, v: .5, g: 6 }); if (g.q >= G.obra) this.liga(g); }
    }
    a.rig.root.visible = a.d < 62; Esconde.põe(a); if (a.d < 62) a.rig.anima(dt, a.e);
  },
  liga(g) {
    Noite.acende.call({ conta() { } }, g, true); J.M.zonas[g.i].alvo = 1; g.txt = 'Gerador ligado'; this.prontos++; Som.fx('gerador'); anel(g.x, g.z, 12, '#66ff9e', 1); treme(.12); const f = this.g.ger - this.prontos;
    if (f) return avisa('Ligaram um gerador!', f > 1 ? `Faltam ${f} para eles fugirem.` : 'Falta 1 para eles fugirem.', 2.4); this.fuga = 45; Som.fx('sirene'); setTimeout(() => Som.fx('apito'), 1800); avisa('Eles estão fugindo!', 'O trem parte em 45 segundos.', 3.5); marca({ x: 0, z: 51, y: 2.6, fixa: 1 }, 'trem', '#ffd04a', 1e9);
    for (const a of this.ativos()) if (a.s === 'vai' || a.s === 'conserta') this.muda(a, 'trem');
  },
  pega(a) {
    if (a.arm) { a.arm.quem = null; a.arm = null; } this.muda(a, 'pego'); a.preso = 0; a.rig.root.visible = true; this.pegos++; J.run.salvos = this.pegos; ganha(5); Perfil.soma('pegou', 4); this.bt = 0; this.at = .5; Som.solta(`voz-${this.k}-ataque`, .8); Som.solta('voz-' + a.k + '-dor', .7, Som.lugar(a.x, a.z)); Som.fx('impacto'); treme(.35); faisca(a.x, 1.2, a.z, '#ffd070', 22, 4); folhaFx('faisca', a.x, 1.3, a.z, 3, .5); for (const m of J.marcas) if (m.o === a) m.t = 0; J.alegre = 2; hud();
    const f = this.g.meta - this.pegos; avisa(`Você pegou ${FICHA[a.k].nome}!`, f > 0 ? (f > 1 ? `Faltam ${f} para vencer.` : 'Falta 1 para vencer.') : 'Meta cumprida! Pegue o resto por mais ingressos.', 2);
  },
  // botão de ação: abrir armário ou sabotar gerador
  age(c) {
    if (c.t === 'arm') { Som.fx('esconde'); const a = c.quem; if (a && a.s === 'arm') { a.x = c.x + Math.sin(c.ry) * 1.1; a.z = c.z + Math.cos(c.ry) * 1.1; Esconde.põe(a); return this.pega(a); } Par.nuvem(10, c.x + Math.sin(c.ry) * .6, 1.1, c.z + Math.cos(c.ry) * .6, 1.6, '#b8a890', { r: .15, r1: .5, v: .6, a: .35, ad: 0, meio: 1 }); return avisa('Vazio', '', 1); }
    if (c.ok) return avisa('Este já está ligado', 'Proteja os outros.', 1.4); if (c.q < 1) return avisa('Ninguém mexeu aqui ainda', '', 1.4); c.q = 0; Som.fx('erro'); Som.fx('raio', 1, c.x, c.z); faisca(c.x, 1.4, c.z, '#ff8a5a', 24, 5); treme(.2); avisa('Gerador sabotado!', 'Vão ter de começar de novo.', 1.8);
  },
  // ---------- poderes ----------
  bote() {
    if (J.fase !== 'jogo' || J.pausa) return; if (this.cdB > 0) return Som.fx('erro'); this.cdB = 4; this.bt = .3; this.bv = 16; let y = Math.hypot(P.vx, P.vz) > 1 ? Math.atan2(P.vx, P.vz) : camYaw, b = 8; const y0 = y;
    for (const a of this.ativos()) { const d = a.d, g = Math.atan2(a.x - P.x, a.z - P.z); if (a.s !== 'arm' && d < b && Math.abs(angDiff(y0, g)) < .6) { b = d; y = g; } } this.by = y; Som.fx('sopro', .7); chaoFx(P.x, P.z, 2.2, PODER_V[this.k][3], 1, .5);
  },
  poder() {
    if (J.fase !== 'jogo' || J.pausa || P.cd > 0) return; const [t, nome, , cor] = PODER_V[this.k]; P.cd = P.f.cd; Som.solta(`voz-${this.k}-achou`, .8); Som.fx('impacto'); especialVilao(this.k, P.x, P.z, .2); domoFx(P.x, 1, P.z, t === 'prende' ? 11 : 4, cor, .8); chaoFx(P.x, P.z, t === 'prende' ? 11 : 4, cor, 1, .8); treme(.25); if (!reduz) J.fov = 1; avisa(nome, '', 1.2);
    if (t === 'veloz') { this.vz = 5; P.doce = 5; P.cansado = 0; P.fol = 100; } if (t === 'salto') { P.vy = 7.4; P.ch = false; P.y += .1; this.bt = .85; this.bv = 13; this.by = Math.hypot(P.vx, P.vz) > 1 ? Math.atan2(P.vx, P.vz) : camYaw; Som.fx('mola'); } if (t === 'some') this.oculto = 7; if (t === 'chapeu') Chapeu.caca(this);
    if (t === 'prende') { let n = 0; for (const a of this.ativos()) if (a.d < 11 && a.s !== 'arm') { a.preso = 3; n++; } Som.fx(this.k === 'volt' ? 'raio' : 'preso', 1, P.x, P.z); if (!n) avisa(nome, 'Ninguém por perto.', 1.4); }
  },
  passo(dt) {
    this.cdB = Math.max(0, this.cdB - dt); this.at = Math.max(0, (this.at || 0) - dt); this.oculto = Math.max(0, this.oculto - dt); this.vz = Math.max(0, this.vz - dt); const cor = PODER_V[this.k][3];
    P.f.vel = (.93 + (VELV[this.k][1] - 3.9) * .055) * (this.vz > 0 ? 1.45 : 1) * (this.virou ? 1.07 : 1); if (this.oculto > 0) P.rig.tint.value.setRGB(.5, 1.05, 1.15); if ((this.vz > 0 || this.oculto > 0) && Math.random() < dt * 40) Par.solta(P.x + (Math.random() - .5) * .8, P.y + Math.random() * 1.8, P.z + (Math.random() - .5) * .8, 0, .4, 0, cor, { f: 3, r: .2, r1: .04, v: .6 });
    if (this.bt > 0) { this.bt -= dt; const s = Math.sin(this.by), c = Math.cos(this.by); J.M.mover(P, s * this.bv * dt, c * this.bv * dt, .34, P.y, false); P.yaw = this.by; Par.solta(P.x - s * .4, P.y + .4 + Math.random() * 1.4, P.z - c * .4, -s, 0, -c, cor, { r: .3, r1: .05, v: .45, a: .8 }); }
    if (J.meia && !this.virou) { this.virou = true; P.rig.veste(this.k + '-noite'); folhaFx('espectro', P.x, 1.5, P.z, 5, 1.2, { cor: '#c86aff' }); domoFx(P.x, 1.2, P.z, 4, '#a04aff', .8); avisa('Meia-noite!', 'Você ficou maior e mais rápido.', 3); }
    if (this.fuga > 0) { const s = Math.ceil(this.fuga); this.fuga = Math.max(.01, this.fuga - dt); if (s !== Math.ceil(this.fuga) && s < 11) Som.fx('tecla', 3); if (this.fuga <= .01) for (const a of this.ativos()) { this.salvos++; a.s = 'fora'; a.rig.root.visible = false; } }
    for (const a of this.turma) this.heroi(a, dt);
    if ((this.tD -= dt) < 0) { this.tD = .5; for (const c of J.coisas) if (c.t === 'ger' && !c.ok && this.turma.some(a => a.s === 'conserta' && a.gen === c)) marca(c, 'gerador', '#ffc04a', .9); for (const a of this.ativos()) if (a.s === 'foge' && a.d < 26 || a.s === 'trem') marca(a, 'olho', '#ff9a7a', .9); }
    const V = this.ativos().length + this.turma.filter(a => a.s === 'pego').length; if (!V) this.pegos >= this.g.meta ? this.venceu() : fim('Eles escaparam');
  },
  // ---------- tela ----------
  alvos() { const l = this.ativos().filter(a => a.s !== 'arm'), q = l.filter(a => a.s === 'conserta'); return (q.length ? q : l).sort((a, b) => a.d - b.d).slice(0, 2); },
  hud(e) {
    põe(e.h, `${this.pegos}/${this.g.meta}`); põe(e.t, this.pegos >= this.g.meta ? 'Meta cumprida' : 'Pegos'); põe($('#fus'), this.fuga ? `Trem ${Math.ceil(this.fuga)} s` : `${this.prontos}/${this.g.ger}`); e.o.classList.toggle('perto', !!this.fuga);
    e.m.classList.toggle('pronta', this.cdB <= 0); e.m.classList.remove('dorme'); e.m.style.setProperty('--q', (1 - this.cdB / 4) * 100 + '%'); põe(e.mt, this.cdB > 0 ? Math.ceil(this.cdB) + '' : 'Bote');
  },
  // ---------- fim ----------
  venceu() {
    const R = J.run, todos = this.pegos === this.g.total, q = 12 + R.n * 4 + (todos ? 10 : 0), D = dados.cacada; J.fase = 'fim'; ganha(q); Perfil.soma('cacadas', 60); D.rec = Math.max(D.rec || 0, R.n); D.n = R.n + 1; salva(); Som.fx('vitoria'); Som.solta(`voz-${this.k}-achou`, .8);
    this.placar(todos ? 'Você pegou todo mundo!' : 'Caçada vencida!', `Você ganhou ${q} ingressos e ${PAGA_MODO.cacadas} estrelas${todos ? ', com bônus por pegar todos' : ''}.`, `Rodada ${R.n + 1}`);
  },
  fim(t) { J.fase = 'fim'; this.placar(t, `Você pegou ${this.pegos}, e a meta da rodada ${J.run.n} era ${this.g.meta}. Tente sabotar os geradores que já estão no meio do conserto.`, 'Tentar de novo'); },
  placar(t, p, b) { placarModo(this, t, p, b, [[`${this.pegos}/${this.g.total}`, 'personagens pegos'], [`${this.prontos}/${this.g.ger}`, 'geradores ligados'], [J.run.ing, 'ingressos']]); }
};
