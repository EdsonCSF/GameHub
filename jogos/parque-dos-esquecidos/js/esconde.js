// Modo Esconde-esconde: primeiro você procura os amigos, depois é a sua vez de se esconder dos vilões
'use strict';
const Esconde = {
  LIMITE: 14, // segundos parado no mesmo canto até alguém ouvir você
  proxima() { return (dados.brinca && dados.brinca.n) || 1; },
  regra(n) { return { amigos: Math.min(8, 4 + n), procura: 105 + Math.min(8, 4 + n) * 9 - n * 4, fogem: Math.min(4, n - 1), viloes: n < 3 ? 1 : 2, conta: 15, some: Math.min(90, 45 + n * 5) }; },
  novo() { Perfil.partida(J.heroi); const v = FICHA[J.heroi].vida; J.run = { modo: 'esconde', n: this.proxima(), h: J.heroi, up: {}, vida: v, max: v, ing: 0, itens: levaMala(), segunda: false, cons: 0, salvos: 0, seed: 1 + (Math.random() * 1e9 | 0) }; this.entra(); },
  async entra() {
    const R = J.run, T = ORDEM[(R.n + 2) % ORDEM.length], sorte = l => l.sort(() => Math.random() - .5); cam.clearViewOffset(); J.fase = 'carga'; for (const q of ['#cartao', '#hud']) $(q).hidden = true;
    $('#carga b').textContent = 'Esconde-esconde • Rodada ' + R.n; $('#carga').style.backgroundImage = 'linear-gradient(#050a1a55,#050a1acc),url(img/modos/esconde.webp?v=1)'; $('#carga').classList.remove('some'); for (const f of FOLHAS) pintura('fx/' + f);
    const G = this.g = this.regra(R.n); this.total = G.amigos; this.vez = 'procura'; this.t = G.procura; this.achados = 0; this.riso = 6; this.pausa = 0; this.velho = 0; this.temp = ''; this.vazio = new Set();
    const quem = sorte(HEROIS.filter(k => k !== R.h)).slice(0, G.amigos); this.pegam = sorte(Object.keys(VILAO).filter(k => k !== 'tufo')).slice(0, G.viloes);
    Som.elenco(R.h, this.pegam); Som.prepara(quem.map(k => `voz-${k}-vitoria`)); await Promise.race([Promise.all([Pecas.carrega(), PIN.estacao(T), ...[corpo(R.h), ...quem, ...this.pegam].map(k => boneco(k).catch(() => { }))]), new Promise(f => setTimeout(f, 16000))]);
    if (J.modo !== 'esconde' || J.run !== R) return; montaEstacao(); J.tema = T; for (const c of J.coisas) if (c.t === 'ger') { Noite.acende.call({ conta() { } }, c, true); J.M.zonas[c.i].value = 1; }
    this.espalha(quem); J.fase = 'intro'; quadro(0, 1); this.apresenta(); $('#carga').classList.add('some');
  },
  apresenta() {
    const G = this.g; $('#cartao').style.setProperty('--capa', 'url(img/modos/esconde.webp?v=1)');
    cartao(`<div class="cx vilao noite"><i></i><div class="cx"><h3>${TEMAS[J.tema].nome}</h3><h2>Rodada ${J.run.n}</h2><ul><li><b>Primeiro, você procura.</b> Ache ${G.amigos} amigos antes do tempo acabar.</li><li><b>Abra os armários</b> e olhe os cantos. O painel avisa se está frio ou quente, e eles não seguram o riso.</li><li><b>Depois, você se esconde.</b> Fique longe dos vilões por ${G.some} segundos.</li></ul><div class="linha"><button class="cta">Contar até dez</button></div></div></div>`, c => c.querySelector('.cta').onclick = () => { Som.liga(); c.hidden = true; comeca(); Som.fx('sino', .6); avisa('Prontos ou não, aí vou eu!', `Ache os ${G.amigos} amigos.`, 3); });
  },
  // ---------- esconderijos ----------
  espalha(quem) {
    const M = J.M, arm = M.mist(J.coisas.filter(c => c.t === 'arm' && Math.hypot(c.x, c.z - 48) > 12)), ja = []; this.amigos = []; const longe = (x, z, d) => Math.hypot(x, z - 48) > 14 && ja.every(q => Math.hypot(q[0] - x, q[1] - z) > d), preso = c => M.nav[c];
    // cantos: células livres com parede ou objeto em dois lados
    const cantos = []; for (let i = NC; i < NC * NC - NC; i++) if (M.alc[i] && (preso(i + 1) || preso(i - 1)) && (preso(i + NC) || preso(i - NC))) { const [x, z] = M.pos(i); if (Math.abs(x) < 47 && Math.abs(z) < 46) cantos.push([x, z, Math.atan2(preso(i + 1) ? -1 : 1, preso(i + NC) ? -1 : 1)]); } M.mist(cantos);
    quem.forEach((k, i) => {
      const a = { k, e: { v: 0 }, x: 0, z: 0, y: 0, yaw: 0, s: 'some', st: 0, ct: 0, cam: null, lento: 0, foge: i < this.g.fogem }; let c = null; if (!a.foge && i % 2) c = arm.find(c => !c.quem && longe(c.x, c.z, 9));
      if (c) { c.quem = a; a.arm = c; a.x = c.x; a.z = c.z; a.yaw = c.ry; } else { const p = cantos.find(p => longe(p[0], p[1], 11)) || cantos.find(p => longe(p[0], p[1], 5)) || cantos[i] || [0, 0, 0]; [a.x, a.z, a.yaw] = p; }
      ja.push([a.x, a.z]); a.rig = rig(() => new Boneco(k, { sombra: .5, pele: pele(k) })); a.rig.root.visible = !a.arm; this.põe(a); this.amigos.push(a);
    }); for (const c of J.coisas) if (c.t === 'arm') c.txt = 'Abrir armário';
  },
  põe(a) { a.y = J.M.piso(a.x, a.z, 0); a.rig.root.position.set(a.x, a.y, a.z); a.rig.root.rotation.y = a.yaw; },
  // o botão de ação, na vez de procurar, abre o armário em vez de entrar nele
  abre(c) {
    Som.fx('esconde'); const a = c.quem; if (!a) { this.vazio.add(c); Par.nuvem(10, c.x + Math.sin(c.ry) * .6, 1.1, c.z + Math.cos(c.ry) * .6, 1.6, '#b8a890', { r: .15, r1: .5, v: .6, a: .35, ad: 0, meio: 1 }); return avisa('Vazio', 'Só poeira e um cabide.', 1.2); }
    c.quem = a.arm = null; a.x = c.x + Math.sin(c.ry) * 1.15; a.z = c.z + Math.cos(c.ry) * 1.15; a.rig.root.visible = true; this.acha(a);
  },
  acha(a) {
    if (a.s === 'achado') return; a.s = 'achado'; a.st = 0; a.yaw = Math.atan2(P.x - a.x, P.z - a.z); this.achados++; ganha(3); Som.fx('certo'); Som.solta('voz-' + a.k + '-vitoria', .8, Som.lugar(a.x, a.z)); treme(.12); Par.nuvem(30, a.x, 1.3, a.z, 4, ['#ffe08a', '#8affd8', '#fff'], { f: 3, r: .16, v: 1, sobe: 1 }); chaoFx(a.x, a.z, 3, '#ffe08a', 2, 1); for (const m of J.marcas) if (m.o === a) m.t = 0; hud();
    const f = this.total - this.achados; avisa(`Achou! Era ${FICHA[a.k].nome}`, f ? (f > 1 ? `Faltam ${f} amigos.` : 'Falta 1 amigo.') : 'Você achou todo mundo!', 2); if (!f) { this.pausa = 3; Som.fx('vitoria'); }
  },
  passo(dt) { this.amigo(dt); this.vez === 'procura' ? this.procura(dt) : this.esconde(dt); },
  tempo(dt, fim) { this.t = Math.max(0, this.t - dt); const s = Math.ceil(this.t); if (s <= 10 && s !== this.velho) { this.velho = s; Som.fx('tecla', 3); } if (!this.t) fim(); },
  amigo(dt) {
    for (const a of this.amigos) {
      if (a.s === 'fora') continue; a.st += dt; const d = a.d = Math.hypot(a.x - P.x, a.z - P.z);
      if (a.s === 'achado') { a.e.v = 0; a.e.agacha = a.e.corre = false; a.e.pose = a.st < 1.8 ? POSES[a.k] : null; if (a.st > 2.4) { a.s = 'fora'; Par.nuvem(18, a.x, 1.2, a.z, 3, ['#ffe08a', '#fff'], { f: 3, r: .14, v: .8, sobe: 1 }); a.rig.root.visible = false; continue; } }
      else if (a.arm) continue;
      else {
        const ve = d < 9 && J.M.raio(P.x, 1.2, P.z, a.x, .8, a.z, 0, .8) >= 1; if (d < 1.9 && ve) { this.acha(a); continue; }
        if (a.foge && a.s === 'some' && ve && d < 5.5) { a.foge = false; a.s = 'corre'; a.st = 0; Som.solta('voz-' + a.k + '-susto', .7, Som.lugar(a.x, a.z)); avisa(`${FICHA[a.k].nome} fugiu!`, 'Corra atrás.', 1.5); let m = -1; for (let i = 0; i < 24; i++) { const g = Math.random() * TAU, q = 12 + Math.random() * 10, x = a.x + Math.sin(g) * q, z = a.z + Math.cos(g) * q, c = J.M.cel(x, z); if (Math.abs(x) > 50 || Math.abs(z) > 50 || c < 0 || !J.M.alc[c]) continue; const n = Math.hypot(x - P.x, z - P.z); if (n > m) { m = n; a.dest = [x, z]; } } a.cam = null; }
        if (a.s === 'corre') { a.e.corre = true; a.e.agacha = false; if (!a.dest || a.st > 9 || Vilao.prototype.vai.call(a, a.dest[0], a.dest[1], 5, dt)) { a.s = 'some'; a.e.corre = false; a.e.v = 0; } } else { a.e.agacha = true; a.e.v = 0; }
      }
      a.rig.root.visible = d < 60; this.põe(a); if (d < 60) a.rig.anima(dt, a.e);
    }
  },
  // ---------- rodada 1 ----------
  procura(dt) {
    if (this.pausa > 0) { if ((this.pausa -= dt) <= 0) this.troca(); return; }
    let b = null; for (const a of this.amigos) if (a.s === 'some' || a.s === 'corre') { if (a.arm) a.d = Math.hypot(a.x - P.x, a.z - P.z); if (!b || a.d < b.d) b = a; } this.temp = !b ? '' : b.d < 7 ? 'Quente' : b.d < 15 ? 'Morno' : b.d < 26 ? 'Frio' : 'Gelado';
    if (b && (this.riso -= dt) < 0) { this.riso = b.d < 15 ? 4.5 : 6.5; Som.solta('voz-' + b.k + '-vitoria', .75, Som.lugar(b.x, b.z), 0, 1.12); Par.nuvem(8, b.x, 1.9, b.z, 1.4, ['#ffe08a', '#ffb0e0'], { f: 3, r: .13, v: 1.2, sobe: 1 }); if (b.d < 24) marca(b, 'olho', '#ffe08a', 1.6); }
    this.tempo(dt, () => fim('O tempo acabou'));
  },
  // ---------- rodada 2 ----------
  troca() {
    const R = J.run, G = this.g; for (const a of this.amigos) { a.s = 'fora'; a.rig.root.visible = false; } for (const c of J.coisas) if (c.t === 'arm') { c.txt = 'Esconder-se'; c.quem = null; } this.vez = 'conta'; this.t = G.conta; this.velho = 0; this.canto = [P.x, P.z, 0]; R.vida = R.max; P.fol = 100; hud(); this.pausa = 0; Som.fx('sirene', .6);
    const l = this.pegam.map(k => FICHAV[k].nome); avisa('Agora esconda-se!', `${l.join(' e ')} ${l.length > 1 ? 'estão contando' : 'está contando'} até ${G.conta} na estação.`, 4);
  },
  solta() {
    this.vez = 'esconde'; this.t = this.g.some; this.velho = 0; this.dica = 9; const M = J.M;
    this.pegam.forEach((k, i) => { const v = new Vilao(k, i); let p = M.pos(M.perto(i ? 4 : -4, 46, M.alc)); if (Math.hypot(p[0] - P.x, p[1] - P.z) < 16) p = M.pos(M.perto(i ? 30 : -30, -20, M.alc)); v.x = p[0]; v.z = p[1]; v.dest = null; v.muda('ronda'); v.põe(); J.vil.push(v); marca(v, 'olho', '#ff8a6a', 3); }); Som.fx('sino', .8); avisa('Lá vêm eles!', 'Troque de lugar de vez em quando.', 2.6);
  },
  esconde(dt) {
    if (this.vez === 'conta') return this.tempo(dt, () => this.solta());
    const c = this.canto; if (Math.hypot(P.x - c[0], P.z - c[1]) > 4) this.canto = [P.x, P.z, 0]; else if ((c[2] += dt) > this.LIMITE) { c[2] = 0; anel(P.x, P.z, 6, '#ffc04a', .8); avisa('Alguém ouviu você!', 'Mude de lugar.', 1.8); this.chama(1); }
    if ((this.dica -= dt) < 0) { this.dica = Math.max(6, 12 - J.run.n); this.chama(11); } // eles passam por perto, sem saber o ponto exato
    for (const v of J.vil) if (P.esc && v.s === 'investiga' && v.certo && v.d < 2.4) { v.certo = 0; saiEsconderijo(); v.alerta(); } // abriu o armário certo
    this.tempo(dt, () => this.venceu());
  },
  chama(r) { const v = J.vil.filter(v => ['ronda', 'procura', 'investiga', 'poleiro'].includes(v.s)).sort((a, b) => a.d - b.d)[r > 2 && J.vil.length > 1 ? Math.random() * 2 | 0 : 0]; if (!v || (r > 2 && v.certo && v.s === 'investiga')) return; const a = Math.random() * TAU, p = J.M.pos(J.M.perto(P.x + Math.sin(a) * r, P.z + Math.cos(a) * r, J.M.alc)); v.e.agacha = false; v.muda('investiga', 16); v.ax = p[0]; v.az = p[1]; v.certo = r < 2; },
  // ---------- tela ----------
  hud(e) {
    const p = this.vez === 'procura', c = this.vez === 'conta'; põe(e.h, Math.ceil(this.t) + ' s'); põe(e.t, p ? `${this.achados}/${this.total}` : c ? 'Esconda-se' : 'Escape'); const f = $('#fus'); põe(f, p ? this.temp : ''); f.dataset.t = p ? this.temp : ''; e.o.classList.toggle('perto', this.t < 10);
  },
  // ---------- fim ----------
  venceu() {
    const R = J.run, q = 12 + R.n * 4, D = dados.brinca = dados.brinca || {}; J.fase = 'fim'; saiEsconderijo(); ganha(q); Perfil.soma('brinca', 60); D.rec = Math.max(D.rec || 0, R.n); D.n = R.n + 1; salva(); Som.fx('vitoria'); setTimeout(() => Som.voz('vitoria'), 700);
    this.placar('Ninguém achou você!', `Você venceu a rodada ${R.n} e ganhou ${q} ingressos e ${PAGA_MODO.brinca} estrelas.`, `Rodada ${R.n + 1}`, 1);
  },
  fim(t) { J.fase = 'fim'; Mini.fecha(); this.placar(t, this.vez === 'procura' ? `Faltou achar ${this.total - this.achados} de ${this.total} amigos na rodada ${J.run.n}.` : `Faltavam ${Math.ceil(this.t)} segundos para vencer a rodada ${J.run.n}.`, 'Tentar de novo'); },
  placar(t, p, b, ok) { placarModo(this, t, p, b, [[`${this.achados}/${this.total}`, 'amigos achados'], [ok ? this.g.some : this.vez === 'esconde' ? Math.floor(this.g.some - this.t) : 0, 'segundos sem ser pego'], [J.run.ing, 'ingressos']]); }
};
