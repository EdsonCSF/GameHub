// Modo Sobreviva até o amanhecer: da meia-noite às 6h, com sala de segurança, câmeras, portas e energia que acaba
'use strict';
const Noite = {
  HORA: 38, // segundos por hora do jogo
  x0: -4.4, x1: 4.4, z0: 42.6, z1: 49.4, zp: 46, // sala de segurança, entre a praça e a plataforma
  E: 100, portas: [], cams: [], chegam: [],
  proxima() { return (dados.noite && dados.noite.n) || 1; },
  dentro(x, z) { return x > this.x0 && x < this.x1 && z > this.z0 && z < this.z1; },
  seguro() { return this.portas.length === 2 && this.portas.every(p => p.fecha) && this.dentro(P.x, P.z) && !J.vil.some(v => this.dentro(v.x, v.z)); },

  // ---------- começo ----------
  novo() { Perfil.partida(J.heroi); J.run = { modo: 'noite', n: this.proxima(), h: J.heroi, up: {}, vida: FICHA[J.heroi].vida, max: FICHA[J.heroi].vida, ing: 0, itens: levaMala(['radio']), segunda: true, cons: 0, salvos: 0, seed: 1 + (Math.random() * 1e9 | 0) }; this.entra(); },
  async entra() {
    const R = J.run, T = ORDEM[(R.n - 1) % ORDEM.length], ate = (p, s) => Promise.race([p, new Promise(f => setTimeout(f, s * 1000))]); cam.clearViewOffset(); J.fase = 'carga'; for (const q of ['#cartao', '#hud']) $(q).hidden = true;
    $('#carga b').textContent = 'Noite ' + R.n + ' no parque'; $('#carga').style.backgroundImage = 'linear-gradient(#050a1a55,#050a1acc),url(img/modos/noite.webp?v=1)'; $('#carga').classList.remove('some'); for (const f of FOLHAS) pintura('fx/' + f);
    const pool = Object.keys(VILAO).filter(k => k !== 'tufo' && k !== TEMAS[T].vilao).sort(() => Math.random() - .5), l = [TEMAS[T].vilao === 'tufo' ? pool.pop() : TEMAS[T].vilao, ...pool].slice(0, 3), horas = R.n === 1 ? [.25, 2, 4] : R.n === 2 ? [.2, 1, 3] : [.15, .8, 2.2]; this.chegam = l.map((k, i) => ({ k, h: horas[i] }));
    Som.elenco(R.h, l.slice(0, 1)); await ate(Promise.all([Pecas.carrega(), PIN.estacao(T), boneco(corpo(R.h)).catch(() => { }), new Promise(f => setTimeout(f, 450))]), 12);
    montaEstacao(); await ate(Promise.allSettled([l[0], l[0] + '-noite'].map(boneco)), 8); boneco(R.h + '-noite').catch(() => { }); setTimeout(() => { for (const k of l.slice(1)) { boneco(k).catch(() => { }); boneco(k + '-noite').catch(() => { }); } Som.elenco(R.h, l); }, 6000);
    this.prepara(); J.fase = 'intro'; quadro(0, 1); this.apresenta(); $('#carga').classList.add('some');
  },
  apresenta() {
    const R = J.run; $('#cartao').style.setProperty('--capa', 'url(img/modos/noite.webp?v=1)');
    cartao(`<div class="cx vilao noite"><i></i><div class="cx"><h3>${TEMAS[J.tema].nome}</h3><h2>Noite ${R.n}</h2><ul><li><b>Aguente até as 6h.</b> São uns 4 minutos.</li><li><b>Energia:</b> gerador quebrado e porta fechada gastam mais. Se acabar, as portas abrem.</li><li><b>Saia para consertar</b> o gerador que quebrar. Cada conserto devolve energia.</li><li><b>Câmeras:</b> veja onde os vilões estão e toque uma sirene para levá-los para longe.</li></ul><div class="linha"><button class="cta">Começar a vigia</button></div></div></div>`, c => c.querySelector('.cta').onclick = () => { Som.liga(); Som.fx('sino'); c.hidden = true; comeca(); avisa('Meia-noite', 'Tudo está ligado. Fique de olho.', 3); });
  },

  // ---------- sala de segurança ----------
  cabine(M) {
    const { x0, x1, z0, z1, zp } = this, L = x1 - x0, cz = (z0 + z1) / 2; J.nt = { pow: { value: 1 } }; this.portas = []; this.E = 100;
    const parede = (b, w) => { // mureta listrada, vidro e viga com lâmpadas
      const n = Math.max(1, Math.round(w / .55)); for (let i = 0; i < n; i++) b.box(i % 2 ? CREM : VERM, w / n, .95, .16, -w / 2 + (i + .5) * w / n, .48, 0); b.box(OUROE, w, .1, .26, 0, 1, 0); b.box(MADE, w, .3, .22, 0, 2.62, 0); b.box(OURO, w, .06, .27, 0, 2.48, 0);
      for (const k of [-1, 1]) { b.cyl(PETR, .09, .09, 2.7, k * w / 2, 1.35, 0); b.sph(OURO, .13, .13, .13, k * w / 2, 2.86, 0); } const q = Math.round(w / .8); for (let i = 0; i < q; i++) { const x = -w / 2 + (i + .5) * w / q; b.sph('#ffd27a', .055, .055, .055, x, 2.62, .14, { luz: 1, s: 6 }); b.luz(x, 2.62, .18, '#ffc060', .9); b.luz(x, 2.62, -.18, '#ffc060', .9); }
    };
    const poe = (x, z, w, lado) => { objeto(x, z, lado ? Math.PI / 2 : 0, b => parede(b, w), J.nt.pow); const c = lado ? { x0: x - .12, x1: x + .12, z0: z - w / 2, z1: z + w / 2, h: 2.6, grade: true } : { x0: x - w / 2, x1: x + w / 2, z0: z - .12, z1: z + .12, h: 2.6, grade: true }; M.cols.push(c); };
    const V = 1.35; poe(0, z0, L, 0); poe(0, z1, L, 0); for (const x of [x0, x1]) { poe(x, (z0 + zp - V) / 2, zp - V - z0, 1); poe(x, (z1 + zp + V) / 2, z1 - zp - V, 1); }
    objeto(0, z0 - .1, Math.PI, b => { b.rb(VERM, 4.4, .72, .14, .06, 0, 3.15, 0); b.rb(PETR, 4.15, .52, .18, .05, 0, 3.15, 0); }, J.nt.pow); const letra = new THREE.Mesh(new THREE.PlaneGeometry(3.7, .56), new THREE.MeshBasicMaterial({ map: placaTex('Sala de segurança'), toneMapped: false })); letra.position.set(0, 3.15, z0 - .2); letra.rotation.y = Math.PI; M.raiz.add(letra);
    [x0, x1].forEach((x, i) => { // porta de correr
      const g = objeto(x, zp, Math.PI / 2, b => { b.box(PETR, V * 2, 2.3, .13, 0, 1.17, 0); for (const k of [-1, 1]) b.box(OURO, V * 2, .09, .17, 0, 1.17 + k * 1.08, 0); for (let j = 0; j < 5; j++) b.box('#17524c', .07, 2.1, .16, -V + .3 + j * .52, 1.17, 0); b.star(OURO, .34, 0, 1.3, .09); b.star(OURO, .34, 0, 1.3, -.09); }); const luz = pontos([[0, 2.95, 0, '#ffffff', 2.2]]); luz.position.set(x, 0, zp); M.raiz.add(luz);
      const c = { x0: x - .14, x1: x + .14, z0: zp - V, z1: zp + V, h: 2.6, grade: true }; this.portas.push({ i, x, g, c, luz, fecha: false, a: 1, bt: 0 }); J.coisas.push({ t: 'porta', i, x, z: zp, r: 1.9, txt: 'Fechar porta' });
    });
    objeto(0, z0 + .75, 0, b => { // painel com as telas
      b.rb(MADE, 3.2, .9, .8, .06, 0, .45, 0); b.box(OURO, 3.25, .06, .86, 0, .92, 0); for (const k of [-1, 0, 1]) { b.rb('#1a2230', .92, .68, .3, .05, k * 1.02, 1.32, -.12, { rx: -.12 }); b.box(['#4affc8', '#6ae0ff', '#ffc86a'][k + 1], .78, .52, .02, k * 1.02, 1.33, .05, { rx: -.12, luz: 1 }); b.luz(k * 1.02, 1.35, .3, ['#4affc8', '#6ae0ff', '#ffc86a'][k + 1], 1.6); } for (let j = 0; j < 9; j++) b.cyl(['#e0453a', '#f0b32c', '#35b6a8'][j % 3], .045, .045, .05, -1.2 + j * .3, .97, .26);
    }, J.nt.pow); M.cols.push({ x0: -1.6, x1: 1.6, z0: z0 + .35, z1: z0 + 1.15, h: 1.05 }); J.coisas.push({ t: 'painel', x: 0, z: z0 + 1.1, r: 1.75, txt: 'Ver câmeras' });
    M.lamps.push({ p: new V3(0, 2.7, cz), c: new V3(1.7, 1.25, .75), r: 9, pow: J.nt.pow, prio: 4 });
  },
  prepara() {
    const M = J.M; J.meia = true; J.nv = 1; noite(1); this.hora = 0; this.quebraT = J.run.n > 2 ? 14 : 20; this.ataca = 26; this.apagou = false; this.sireneT = 0; this.cams = []; J.feitos = 0;
    const ger = J.coisas.filter(c => c.t === 'ger'); for (const c of ger) { c.txt = 'Consertar'; this.acende(c, true); M.zonas[c.i].value = 1; }
    ger.forEach((c, i) => { const s = i % 2 ? 1 : -1, ux = Math.sin(this.ry(c)), uz = Math.cos(this.ry(c)); let b = null, m = 0; for (const a of [.5 * s, -.5 * s, .1, .9 * s, -.9 * s]) { const vx = ux * Math.cos(a) + uz * Math.sin(a), vz = uz * Math.cos(a) - ux * Math.sin(a), k = M.raio(c.x + ux * .8, 2, c.z + uz * .8, c.x + vx * 7, 3.2, c.z + vz * 7, .3) * 7 - .3; if (k > m + .6) { m = k; b = [c.x + vx * k, c.z + vz * k]; } } this.cams.push({ nome: 'Gerador ' + (i + 1) + (M.areas[M.sala(c.x, c.z)] ? ' • ' + M.areas[M.sala(c.x, c.z)].nome : ''), c, x: b[0], y: 3.3, z: b[1], ax: c.x + ux * .8, ay: 1, az: c.z + uz * .8 }); });
    this.portas.forEach((p, i) => this.cams.push({ nome: i ? 'Porta direita' : 'Porta esquerda', p, x: p.x * 1.55, y: 3.3, z: 38.6, ax: p.x * 1.25, ay: .8, az: 46 }));
    for (const p of this.portas) p.cel = this.celulas(p); this.liberaRota();
  },
  ry(c) { return Math.atan2(c.fx - c.x, c.fz - c.z); },
  celulas(p) { const M = J.M, l = [], r = .62; for (let i = Math.ceil(p.c.x0 - r + OFN); i <= p.c.x1 + r + OFN; i++) for (let j = Math.ceil(p.c.z0 - r + OFN); j <= p.c.z1 + r + OFN; j++) { const k = j * NC + i; if (!M.nav[k]) l.push(k); } return l; },
  // com a porta fechada, o caminho deixa de existir também para os vilões
  liberaRota() { const M = J.M; for (const p of this.portas) for (const k of p.cel) M.nav[k] = p.fecha ? 1 : 0; M.alc = M.inunda(0, 39.5); },
  porta(i, quer) {
    const p = this.portas[i], v = quer ?? !p.fecha; if (v === p.fecha) return; if (v && this.E <= 0) { Som.fx('erro'); return avisa('Sem energia', 'Conserte um gerador para fechar as portas.', 1.8); }
    p.fecha = v; Som.fx('porta', 1.2, p.x, this.zp); const l = J.M.cols, k = l.indexOf(p.c); if (v && k < 0) l.push(p.c); if (!v && k >= 0) l.splice(k, 1); this.liberaRota(); for (const c of J.coisas) if (c.t === 'porta' && c.i === i) c.txt = v ? 'Abrir porta' : 'Fechar porta'; J.rotaT = 0;
    if (v) { if (Math.abs(P.x - p.x) < .5 && Math.abs(P.z - this.zp) < 1.4) P.x = p.x * .82; for (const w of J.vil) w.cam = null; } this.painel();
  },

  // ---------- geradores ----------
  acende(c, on) { c.ok = on ? 1 : 0; c.L.c.set(...(on ? [.3, 1.3, .6] : [1.6, .45, .2])); c.feixe.visible = c.s.visible = !on; const z = J.M.zonas[c.i]; z.alvo = on ? 1 : 0; if (!on) z.value = .1; this.conta(); },
  conta() { J.feitos = J.coisas.filter(c => c.t === 'ger' && c.ok).length; },
  quebra(c) { c.et = 0; this.acende(c, false); Som.fx('choque', 1.2); Som.fx('sirene', .6, c.x, c.z); faisca(c.x, 1.6, c.z, '#ffb04a', 26, 5); marca(c, 'gerador', '#ff8a4a', 1e9); avisa('Um gerador quebrou', 'A energia está acabando mais rápido.', 2.2); J.rotaT = 0; this.painel(); },
  ligou(c) { this.acende(c, true); J.run.cons++; P.turbo = false; J.alegre = 2.4; J.rotaT = 0; this.E = Math.min(100, this.E + 14); this.volta(); ganha(2); Som.fx('fusivel'); Som.fx('gerador'); folhaFx('energia', c.x, 1.7, c.z, 4.2, 1.3); treme(.15); anel(c.x, c.z, 12, '#66ff9e', 1); faisca(c.x, 1.7, c.z, '#8affb8', 30, 5); ruido(c.x, c.z, 20); avisa('Gerador consertado', 'Mais 14% de energia.', 2); hud(); },
  volta() { if (!this.apagou || this.E <= 0) return; this.apagou = false; J.nt.pow.value = 1; avisa('A energia voltou', '', 1.8); },
  alvos() { const l = J.coisas.filter(c => c.t === 'ger' && !c.ok).sort((a, b) => Math.hypot(a.x - P.x, a.z - P.z) - Math.hypot(b.x - P.x, b.z - P.z)).slice(0, 2); this.alvoT = l.length ? 'ger' : 'sala'; return l.length ? l : [{ x: 0, z: this.zp }]; },
  rotulo() { return this.alvoT === 'ger' ? 'Conserto ' : 'Sala '; },

  // ---------- relógio da noite ----------
  passo(dt) {
    const h = J.rel / this.HORA, n = J.run.n, ger = J.coisas.filter(c => c.t === 'ger'), ruins = ger.filter(c => !c.ok).length;
    if (h >= 6) return this.amanhece();
    if ((h | 0) > this.hora) { this.hora = h | 0; Som.fx('sino', .4); avisa(this.hora + 'h da manhã', this.hora === 5 ? 'Só mais uma hora.' : ['', 'Tem mais coisa andando por aí.', 'Continue de olho nas câmeras.', 'Metade da noite já foi.', 'Falta pouco para o sol.'][this.hora], 2.6); this.suprimento(); }
    J.aurora = clamp((h - 5) * .55);
    if (this.chegam.length && h >= this.chegam[0].h) { const q = this.chegam.shift(), v = new Vilao(q.k, J.vil.length % 3); J.vil.push(v); if (J.vil.length > 1) { Som.fx('voz_' + q.k); avisa(FICHAV[q.k].nome + ' entrou no parque', FICHAV[q.k].dica, 3); } }
    // energia
    if (this.E > 0) { const g = .1 + ruins * .2 + this.portas.filter(p => p.fecha).length * .42 + (J.ve !== null ? .28 : 0); this.E = Math.max(0, this.E - g * dt * (1 + Math.min(.4, (n - 1) * .08))); if (this.E < 25 && !this.fraca) { this.fraca = 1; Som.fx('erro'); avisa('Energia baixa', 'Abra as portas e conserte os geradores.', 2.4); } if (this.E > 35) this.fraca = 0; }
    if (this.E <= 0 && !this.apagou) { this.apagou = true; if (J.ve !== null) this.fechaCam(); for (const p of this.portas) this.porta(p.i, false); J.nt.pow.value = .04; Som.fx('fim2'); treme(.4); avisa('A energia acabou!', 'As portas abriram. Conserte um gerador.', 3.4); }
    if ((this.quebraT -= dt) < 0) { const l = ger.filter(c => c.ok && Math.hypot(c.x - P.x, c.z - P.z) > 5); if (ruins < 3 && l.length) this.quebra(l[Math.random() * l.length | 0]); this.quebraT = Math.max(15, 31 - n * 1.6 - h * 1.2) + Math.random() * 6; }
    // de tempos em tempos um vilão vem até a sala
    if ((this.ataca -= dt) < 0) { this.ataca = Math.max(14, 27 - n - h * 1.5) + Math.random() * 6; const l = J.vil.filter(v => !v.calmo && !['caca', 'salto', 'tonto', 'oculto', 'sobe', 'poleiro', 'foge'].includes(v.s)), v = l[Math.random() * l.length | 0]; if (v) { const p = this.portas[v.x < 0 ? 0 : 1]; v.muda('investiga', 40); v.ax = p.x * 1.32; v.az = this.zp; v.visita = p.i; } }
    for (const p of this.portas) {
      p.a = damp(p.a, p.fecha ? 0 : 1, 9, dt); p.g.position.z = this.zp + p.a * 2.45; p.luz.visible = this.E > 0; p.luz.position.y = p.fecha ? 0 : -.02; p.bt = Math.max(0, p.bt - dt); p.g.position.x = p.x + (p.bt > 0 ? Math.sin(J.t * 60) * p.bt * .12 : 0);
      if (p.fecha) for (const v of J.vil) if (Math.abs(v.z - this.zp) < 1.6 && Math.abs(v.x - p.x) < .75) { v.x = p.x + Math.sign(p.x) * .78; v.cam = null; }
    }
    for (const v of J.vil) { if (v.visita === undefined) continue; const p = this.portas[v.visita]; if (v.s === 'caca' || v.calmo || J.trevas > 0) { v.visita = undefined; continue; } if (v.s === 'procura') this.bate(v, p, dt); else if (v.s !== 'investiga') v.visita = undefined; }
    this.sireneT = Math.max(0, this.sireneT - dt); if (J.ve !== null) this.mostra();
  },
  bate(v, p, dt) { // porta fechada segura o vilão, mas cada pancada gasta energia
    if (!p.fecha || Math.hypot(v.x - p.x * 1.32, v.z - this.zp) > 2.4) { v.visita = undefined; if (!p.fecha && this.dentro(P.x, P.z) && Math.hypot(v.x - p.x, v.z - this.zp) < 3.4 && !P.invis) v.alerta(); return; }
    v.yaw = -Math.sign(p.x) * Math.PI / 2; if ((v.pancada = (v.pancada ?? .5) - dt) > 0) return; v.pancada = 1.05; v.pn = (v.pn || 0) + 1; v.e.ataca = true; setTimeout(() => v.e.ataca = false, 350); p.bt = .5; this.E = Math.max(0, this.E - 2.5); Som.fx('pouso', .9, p.x, this.zp); treme(.18); if (v.pn === 1) avisa(FICHAV[v.k].nome + ' está na porta!', 'Mantenha fechada até ele ir embora.', 2);
    if (v.pn >= 4) { v.pn = 0; v.visita = undefined; v.dest = null; v.sus = 0; v.muda('ronda'); v.dest = J.M.pos(J.M.perto((Math.random() - .5) * 80, -10 - Math.random() * 30, J.M.alc)); }
  },
  suprimento() { const M = J.M, l = M.anc.filter(a => { const c = M.cel(a.x + Math.sin(a.ry), a.z + Math.cos(a.ry)), d = Math.hypot(a.x, a.z - 46); return c >= 0 && M.alc[c] && d > 9 && d < 34 && !J.coisas.some(o => Math.hypot(o.x - a.x, o.z - a.z) < 2.4) && !M.cols.some(o => a.x > o.x0 - .3 && a.x < o.x1 + .3 && a.z > o.z0 - .3 && a.z < o.z1 + .3); }), a = l[Math.random() * l.length | 0]; if (!a) return; const c = item(['curativo', 'doce', 'amuleto', 'radio', 'curativo', 'pilha', 'relogio', 'extintor', 'chave'][Math.random() * 9 | 0], a.x + Math.sin(a.ry) * .3, a.z + Math.cos(a.ry) * .3); iconeMundo(c, c.k, 1.33, .75); marca(c, c.k === 'radio' || c.k === 'amuleto' || c.k === 'curativo' || c.k === 'doce' ? c.k : 'mao', '#ffe08a', 16); },
  hud(e) {
    const m = J.rel / this.HORA * 60, E = Math.ceil(this.E); põe(e.h, `0${Math.min(5, m / 60 | 0)}:${String(Math.floor(m % 60 / 10) * 10).padStart(2, '0')}`); põe(e.t, `${J.feitos}/4`); põe($('#fus'), E + '%'); e.o.classList.toggle('fraca', E < 25);
  },

  // ---------- câmeras ----------
  abreCam() { if (this.E <= 0) { Som.fx('erro'); return avisa('Sem energia', 'As câmeras voltam quando você consertar um gerador.', 1.8); } P.vx = P.vz = 0; resetInput(); J.ve = J.ve0 || 0; $('#cams').hidden = false; document.body.classList.add('oculta'); Som.fx('clique'); this.troca(0); },
  fechaCam() { if (J.ve === null) return; J.ve0 = J.ve; J.ve = null; $('#cams').hidden = true; document.body.classList.remove('oculta'); Som.fx('clique'); tamanho(); quadro(0, 1); },
  troca(d) { J.ve = (J.ve + d + this.cams.length) % this.cams.length; const r = $('#cams .ruido'); r.style.animation = 'none'; void r.offsetWidth; r.style.animation = ''; Som.fx('tecla', J.ve); this.painel(); this.mostra(); },
  painel() { if (J.ve === null || !this.cams.length) return; this.portas.forEach((p, i) => { const b = $('#c-p' + i); b.textContent = `Porta ${i ? 'direita' : 'esquerda'}: ${p.fecha ? 'fechada' : 'aberta'}`; b.classList.toggle('on', p.fecha); }); },
  mostra() {
    const q = this.cams[J.ve]; põe($('#c-nome'), `${J.ve + 1}/${this.cams.length}  ${q.nome}`); const est = q.c ? (q.c.ok ? 'Funcionando' : 'Quebrado') : q.p.fecha ? 'Fechada' : 'Aberta'; põe($('#c-est'), est); $('#c-est').className = est === 'Quebrado' ? 'ruim' : ''; põe($('#c-hora'), hE.h.textContent + '   Energia ' + Math.ceil(this.E) + '%');
    const l = J.vil.filter(v => v.s !== 'oculto' && Math.hypot(v.x - q.ax, v.z - q.az) < 13); põe($('#c-quem'), l.length ? l.map(v => FICHAV[v.k].nome).join(' e ') + (l.length > 1 ? ' estão' : ' está') + ' por aqui' : 'Ninguém por perto'); $('#c-quem').classList.toggle('ruim', !!l.length); const b = $('#c-som'); b.disabled = this.sireneT > 0; põe(b, this.sireneT > 0 ? `Sirene em ${Math.ceil(this.sireneT)} s` : 'Tocar sirene aqui');
  },
  sirene() {
    if (J.ve === null || this.sireneT > 0) return; const q = this.cams[J.ve]; this.sireneT = 14; this.E = Math.max(0, this.E - 3); Som.fx('sirene', .8); anel(q.ax, q.az, 7, '#ff5a3a', 1.4); domoFx(q.ax, 1, q.az, 5, '#ff6a4a', 1);
    let n = 0; for (const v of J.vil) if (!v.calmo && v.s !== 'oculto') { if (v.s === 'caca') { v.perde = 9; v.muda('procura', .2); } v.visita = undefined; if (['ronda', 'procura', 'investiga', 'descansa'].includes(v.s)) { v.muda('investiga', 30); v.ax = q.ax; v.az = q.az; n++; } } avisa(n ? 'Os vilões ouviram a sirene' : 'Ninguém ouviu a sirene', '', 1.6); this.mostra();
  },
  tecla(k) { if (k === 'escape' || k === 'e') this.fechaCam(); if (k === 'arrowleft' || k === 'a') this.troca(-1); if (k === 'arrowright' || k === 'd') this.troca(1); if (k === '1') this.porta(0); if (k === '2') this.porta(1); if (k === 'q' || k === ' ') this.sirene(); },
  camera(dt) {
    const q = this.cams[J.ve], M = J.M, a = Math.sin(J.t * .45) * .22, dx = q.ax - q.x, dz = q.az - q.z; if (Math.abs(cam.fov - 74) > .1) { cam.fov = 74; cam.updateProjectionMatrix(); } cam.position.set(q.x, q.y, q.z); cam.lookAt(q.x + dx * Math.cos(a) + dz * Math.sin(a), q.ay, q.z + dz * Math.cos(a) - dx * Math.sin(a));
    U.uFP.value.set(q.x, q.y, q.z); U.uFD.value.set(dx, q.ay - q.y, dz).normalize(); U.uFC.value.set(.9, 1.15, 1.05); M.luzes(q.ax, q.az); M.corta(q.x, q.z, D_VER); if (q.p) Clima.trem(dt, M.trem, .3);
  },

  // ---------- fim ----------
  amanhece() {
    const R = J.run; J.fase = 'aurora'; if (J.ve !== null) this.fechaCam(); Mini.fecha(); if (J.trevas > 0) { J.trevas = 0; P.rig.veste(corpo(R.h)); } if (P.esc) saiEsconderijo(); document.body.classList.remove('trevas', 'quase'); $('#hud').hidden = true; $('#marcas').innerHTML = ''; J.marcas = []; for (const o of J.trilha) o.visible = false; Som.modo = 'viagem'; Som.fx('sino', .5); Som.fx('vitoria'); setTimeout(() => Som.voz('vitoria'), 900);
    this.E = 100; J.nt.pow.value = 1; for (const c of J.coisas) if (c.t === 'ger') this.acende(c, true); for (const p of this.portas) this.porta(p.i, false); P.x = 0; P.z = 40.4; P.y = 0; P.yaw = Math.PI; J.meia = false; const px = [-2.1, 2.1, -3.7]; for (const v of J.vil) if (v.k === 'tufo') { v.e.escondido = false; }
    J.vil.forEach((v, i) => { v.virou = 0; v.rig.veste(v.k); v.x = px[i]; v.z = i > 1 ? 40.6 : 41.4; v.y = 0; v.yaw = Math.PI; v.rig.root.visible = true; v.põe(); Par.nuvem(20, v.x, 1.4, v.z, 4, ['#ffe08a', '#8affd8'], { f: 3, r: .16, v: 1.2, sobe: 1 }); });
    let t = 0, pronto = 0; J.cena = dt => {
      t += dt; const k = clamp(t / 3.5), e = k * k * (3 - 2 * k), rr = P.rig.root; J.aurora = .55 + e * .45; noite(1 - e); rr.visible = true; rr.position.set(P.x, Math.abs(Math.sin(t * 5)) * .16 * (t < 4 ? 1 : 0), P.z); rr.rotation.y = Math.PI; P.rig.anima(dt, { v: 0, pose: POSES[R.h] }); J.vil.forEach((v, i) => { v.rig.anima(dt, { v: 0 }); v.rig.root.rotation.y = Math.PI + Math.sin(t * 2 + i) * .2; });
      if (cam.fov !== 50) { cam.fov = 50; cam.updateProjectionMatrix(); } cam.position.set(Math.sin(t * .25) * 1.3, 1.5 + (1 - e) * 1.6, 35.4 - (1 - e) * 1.5); cam.lookAt(0, 1.35, 41); U.uFP.value.set(0, 3, 35); U.uFD.value.set(0, -.25, 1).normalize(); U.uFC.value.set(.9, .7, .5); J.M.luzes(0, 41); J.M.corta(0, 36, D_VER); if (Math.random() < dt * 14) Par.solta((Math.random() - .5) * 8, 4, 38 + Math.random() * 4, 0, -.5, 0, ['#ffe08a', '#ff8ac0', '#8affd8'][Math.random() * 3 | 0], { f: 4, r: .08, v: 3, ad: 0, on: .6, gi: 5 });
      if (t > 3.2 && !pronto) { pronto = 1; this.venceu(); }
    };
  },
  venceu() {
    const R = J.run, q = 20 + R.n * 5, D = dados.noite = dados.noite || {}; ganha(q); Perfil.soma('noites', 60); D.rec = Math.max(D.rec || 0, R.n); D.n = R.n + 1; salva();
    cartao(`<div class="cx"><h2>Amanheceu!</h2><p>Você passou a noite ${R.n} no parque. Com o sol, os vilões voltaram ao normal.</p><div class="nums"><span><b>${R.cons}</b>consertos</span><span><b>${R.salvos}</b>vilões acalmados</span><span><b>${R.ing}</b>ingressos</span></div><div class="linha"><button class="cta">Noite ${R.n + 1}</button><button class="sec">Voltar ao lobby</button></div></div>`, c => { c.querySelector('.cta').onclick = () => { Som.fx('clique'); this.novo(); }; c.querySelector('.sec').onclick = () => { Som.fx('clique'); limpa(); J.M = null; Lobby.entra(); }; }, 'viaja');
  },
  fim(t) {
    const R = J.run, h = Math.min(5, J.rel / this.HORA | 0), D = dados.noite = dados.noite || { n: R.n }; D.hora = R.n >= (D.hn || 0) ? Math.max(R.n > (D.hn || 0) ? 0 : D.hora || 0, h) : D.hora; D.hn = Math.max(D.hn || 0, R.n); salva(); J.fase = 'fim'; document.body.classList.remove('trevas', 'quase'); document.body.classList.add('oculta'); Som.modo = 'menu'; Mini.fecha();
    cartao(`<div class="cx"><h2>${t}</h2><p>Você aguentou até as ${h}h da noite ${R.n}. O sol nasce às 6h.</p><div class="nums"><span><b>${h}h</b>da manhã</span><span><b>${R.cons}</b>consertos</span><span><b>${R.salvos}</b>vilões acalmados</span><span><b>${R.ing}</b>ingressos</span></div><div class="linha"><button class="cta">Tentar de novo</button><button class="sec">Voltar ao lobby</button></div></div>`, c => { c.querySelector('.cta').onclick = () => { Som.fx('clique'); this.novo(); }; c.querySelector('.sec').onclick = () => { Som.fx('clique'); limpa(); J.M = null; Lobby.entra(); }; });
  }
};
$('#c-ant').onclick = () => Noite.troca(-1); $('#c-prox').onclick = () => Noite.troca(1); $('#c-p0').onclick = () => Noite.porta(0); $('#c-p1').onclick = () => Noite.porta(1); $('#c-som').onclick = () => Noite.sirene(); $('#c-sai').onclick = () => Noite.fechaCam();
