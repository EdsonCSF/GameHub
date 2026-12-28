// Modelos 3D dos heróis e vilões, feitos de peças simples a partir das pranchas
'use strict';
const CREME = '#f3dfb8', OURO = '#d99a2b', OUROE = '#a86a1c', COURO = '#6e3d22';

class Rig {
  constructor(o = {}) { this.root = new THREE.Group(); this.o = o; this.b = {}; this.balanco = []; this.t = Math.random() * 9; this.f = 0; this.tint = { value: new THREE.Color(1, 1, 1) }; this.op = { value: o.op || 1 }; }
  osso(nome, pai, x, y, z) { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.order = 'YXZ'; (pai ? this.b[pai] : this.root).add(g); g.B = new Build(); g.y0 = y; this.b[nome] = g; return g.B; }
  // articulação que balança sozinha (cabelo, cauda)
  mola(nome, pai, x, y, z, ax = .1, vel = 2.2, fase = 0, eixo = 'z') { this.balanco.push({ nome, ax, vel, fase, eixo }); return this.osso(nome, pai, x, y, z); }
  base({ q = .72, om = .4, lo = .22, lp = .12, cab = .5, br = .24, pe = .36 }) {
    const o = {}; o.corpo = this.osso('corpo', null, 0, q, 0); o.cab = this.osso('cab', 'corpo', 0, cab, 0);
    for (const [s, k] of [['E', 1], ['D', -1]]) {
      o['br' + s] = this.osso('br' + s, 'corpo', lo * k, om, 0); o['an' + s] = this.osso('an' + s, 'br' + s, 0, -br, 0);
      o['pe' + s] = this.osso('pe' + s, null, lp * k, q, 0); o['ca' + s] = this.osso('ca' + s, 'pe' + s, 0, -pe, 0);
    } return o;
  }
  pronto() {
    if(this.b.cab&&this.b.corpo)decorarHeroi(this.b);
    const T = this.tint, F = !!this.o.op, m = material({ TOON: 1, tint: T, op: this.op, FANTASMA: F }), g = material({ BRILHO: 1, tint: T }), c = F ? null : material({ CONTORNO: 1, w: this.o.w || .016 });
    this.m = m; for (const k in this.b) { const b = this.b[k]; for (const x of b.B.malhas(m, g, null, c)) { x.frustumCulled = false; b.add(x); } delete b.B; }
    const s = new THREE.Mesh(new THREE.CircleGeometry(1, 20), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: .42, depthWrite: false })); s.rotation.x = -Math.PI / 2; s.position.y = .03; s.scale.setScalar(this.o.sombra || .46); this.sombra = s; this.root.add(s);
    this.root.scale.setScalar(this.o.escala || 1); return this;
  }
  // e: {v: velocidade, corre, agacha, ar, pose}
  anima(dt, e) {
    this.t += dt; const b = this.b, t = this.t, v = e.v || 0, k = 1 - Math.exp(-dt * 14), R = (n, x, y, z) => { const r = b[n] && b[n].rotation; if (!r) return; r.x += (x - r.x) * k; r.y += ((y || 0) - r.y) * k; r.z += ((z || 0) - r.z) * k; };
    this.f += dt * (v > .1 ? 3.2 + v * 1.45 : 0); const f = this.f, a = clamp(v / 5) * (this.o.passo || 1), s = Math.sin(f), c = Math.cos(f), ag = e.agacha ? 1 : 0;
    const q = this.o.anim ? this.o.anim(this, e, R, dt) : null; if (q !== true) {
      const P = e.pose || {}; let bob = v > .1 ? Math.abs(c) * .07 * a : Math.sin(t * 2.1) * .012;
      b.corpo.position.y = damp(b.corpo.position.y, b.corpo.y0 + bob - ag * .24 + (e.ar ? .05 : 0), 16, dt);
      for (const n of ['peE', 'peD']) if (b[n]) b[n].position.y = damp(b[n].position.y, b[n].y0 - ag * .2, 16, dt);
      R('corpo', (e.corre ? .26 : .05) * a + ag * .5, s * .12 * a, Math.sin(t * 1.3) * .015);
      R('cab', -(e.corre ? .16 : 0) * a - ag * .35 + Math.sin(t * 1.7) * .02, P.olha || 0, P.inclina || Math.sin(t * .9) * .03);
      if (e.ar) { R('peE', -.9); R('caE', 1.2); R('peD', .3); R('caD', .7); R('brE', -.5, 0, .9); R('brD', -.5, 0, -.9); R('anE', -.5); R('anD', -.5); }
      else {
        R('peE', -s * .95 * a - ag * .8, 0, .04 + (P.abre || 0)); R('peD', s * .95 * a - ag * .8, 0, -.04 - (P.abre || 0)); R('caE', Math.max(0, c) * 1.25 * a + ag * 1.35 + .04); R('caD', Math.max(0, -c) * 1.25 * a + ag * 1.35 + .04);
        const mexe = (l, z0) => { const p = P['br' + l]; if (p && v < .1) { R('br' + l, p[0], p[1], p[2]); R('an' + l, p[3] || 0, p[4] || 0, p[5] || 0); } else if (this.o.segura === l) { R('br' + l, -.75 + s * .08 * a, 0, z0 * .5); R('an' + l, -.75); } else { const g = l === 'E' ? s : -s; R('br' + l, g * 1.0 * a, 0, z0); R('an' + l, -.2 - (e.corre ? 1.1 : .3) * a); } };
        mexe('E', .22); mexe('D', -.22);
      }
    }
    for (const m of this.balanco) { const g = b[m.nome].rotation, w = Math.sin(t * m.vel + m.fase) * m.ax; if (m.eixo === 'z') g.z = w; else g.y = w; g.x = damp(g.x, (m.nome[0] === '_' ? .5 : .16) * clamp(v / 6) + Math.sin(f * 2 + m.fase) * .07 * a, 8, dt); }
  }
}
function olho(B, x, y, z, r, iris, o = {}) {
  const ry = o.ry || 0; B.push(x, y, z, ry, o.rx || 0);
  B.sph('#fff6e4', r, r * (o.alt || 1.2), r * .5, 0, 0, 0); const px = o.px || 0;
  B.sph(iris, r * .62, r * .72, r * .2, px, -.04 * r, r * .4, { luz: o.luz }); B.sph('#140c14', r * .34, r * .44, r * .14, px, -.04 * r, r * .54); B.sph('#ffffff', r * .16, r * .18, r * .08, px + r * .2, r * .26, r * .66, { luz: 1 });
  if (o.palp) B.sph(o.palp, r * 1.12, r * .8, r * .62, 0, r * (o.pab || .78), r * .06, { rz: o.brava || 0 });
  if (o.cilio) for (let i = 0; i < 3; i++) B.cyl('#1c0f1c', .004, .012, r * .7, (o.cilio) * r * (.7 + i * .22), r * (1.05 - i * .3), r * .25, { rz: -o.cilio * (.5 + i * .3), s: 5 });
  B.pop();
}
const selo = (B, x, y, z, ry = 0, s = 1) => { B.push(x, y, z, ry, 0, .1, s); B.box(CREME, .12, .16, .02, 0, 0, 0); B.star('#b3262a', .04, 0, 0, .008, { n: 4, ri: .4 }); B.pop(); };
const bota = (B, c, sola, y, k = 1, cano = .16) => { B.rb(sola, .19 * k, .07, .34 * k, .03, 0, y + .035, .06); B.rb(c, .175 * k, .13, .31 * k, .06, 0, y + .11, .055); B.cyl(c, .085 * k, .08 * k, cano, 0, y + .13 + cano / 2, -.02); for (let i = 0; i < 3; i++) B.box(CREME, .1 * k, .014, .02, 0, y + .15 + i * .035, .15 * k - i * .035, { rx: -.5 }); };
const mao = (B, c, y, r = .06) => { B.sph(c, r, r * 1.1, r * .9, 0, y, 0); for (let i = -1; i < 2; i++) B.sph(c, r * .36, r * .8, r * .4, i * r * .55, y - r * .95, r * .1); B.sph(c, r * .35, r * .7, r * .4, 0, y - r * .2, r * .95); };

const HEROI = {
  kika() {
    const r = new Rig({ sombra: .5 }), o = r.base({ q: .74, om: .33, lo: .19, cab: .52 }), RX = '#c0569b', FT = '#7b2f6d', TL = '#17605f', PL = '#e9b08e';
    const B = o.corpo; B.cyl(PL, .115, .125, .16, 0, .1, 0); B.cyl('#f0e2c8', .16, .165, .22, 0, .27, 0, { fz: .8 }); B.sph('#f0e2c8', .17, .09, .13, 0, .37, 0); B.star('#3b3a4a', .07, 0, .28, .125); B.cyl(PL, .05, .05, .12, 0, .46, 0);
    B.cyl('#6d2350', .175, .185, .07, 0, .02, 0, { fz: .85 }); B.box(OURO, .08, .07, .03, 0, .02, .155); B.sph(TL, .2, .13, .17, 0, -.06, 0); B.tor(OURO, .1, .012, .13, -.08, .13, { a: 3.4, rz: 3.0, ry: .5 }); selo(B, .1, -.1, .2);
    for (const s of ['E', 'D']) {
      const k = s === 'E' ? 1 : -1; o['br' + s].sph('#f0e2c8', .085, .08, .085, 0, -.02, 0).cyl(PL, .042, .038, .24, 0, -.13, 0); o['an' + s].cyl(PL, .038, .036, .14, 0, -.06, 0).cyl(FT, .05, .052, .1, 0, -.15, 0); mao(o['an' + s], PL, -.24, .058);
      o['pe' + s].cyl(TL, .13, .165, .36, 0, -.18, 0); o['ca' + s].cyl(TL, .165, .15, .2, 0, -.07, 0).sph(TL, .165, .08, .165, 0, -.17, 0); if (k > 0) o['pe' + s].star(CREME, .1, .13, -.2, .06, { ry: 1.1 }); else o['pe' + s].star(CREME, .1, -.03, -.2, .15);
      bota(o['ca' + s], '#7a2d66', '#ecdcc0', -.38, 1.15, .1);
    }
    const C = o.cab; C.push(0, .24, 0, 0, 0, -.06); C.rb(RX, .72, .48, .24, .055, 0, 0, 0); C.rb('#a8468a', .6, .36, .27, .04, 0, 0, 0); C.rb('#e7cdb4', .56, .11, .285, .03, 0, .145, 0); C.rb('#5c2050', .5, .17, .285, .04, 0, .01, 0); C.box('#2a1026', .2, .1, .29, 0, .01, 0);
    olho(C, -.15, .02, .135, .088, '#7a3b1f', { palp: RX, brava: -.28, px: .02, cilio: -1 }); olho(C, .15, .02, .135, .088, '#7a3b1f', { palp: RX, brava: .28, px: -.02, cilio: 1 });
    C.sph('#4a1030', .1, .055, .03, .03, -.12, .135); C.sph('#f0708a', .05, .075, .035, .05, -.165, .15); for (const x of [-.3, .3]) for (const y of [-.2, .2]) C.cyl('#e8d9c0', .018, .018, .02, x, y, .125, { rx: Math.PI / 2, s: 6 }); selo(C, .27, .17, .15, 0, .9); C.pop();
    for (const k of [1, -1]) {
      const n = k > 0 ? 'cabE' : 'cabD', H = r.mola(n, 'cab', .24 * k, .5, -.02, .07, 2.4, k); H.cyl('#1f8078', .07, .08, .08, 0, .02, 0, { rz: -.3 * k });
      const fita = (pts, w) => H.tubo((x, y, z) => '#8c3a7c', pts.map(p => [p[0] * k, p[1], p[2]]), t => w * (1 - t * .25), { fz: 1, fx: .7, fy: .55, s: 8, n: 22 });
      fita([[0, .04, 0], [.08, .26, .02], [.27, .3, .03], [.38, .12, .02], [.32, -.12, 0], [.2, -.05, -.03]], .062); fita([[0, .04, -.03], [.02, .2, -.06], [.16, .36, -.05], [.36, .28, -.05], [.46, 0, -.05], [.4, -.3, -.05], [.27, -.46, -.03], [.34, -.62, 0], [.46, -.58, .04]], .058); fita([[0, .04, .03], [.1, .16, .07], [.24, .1, .08], [.27, -.1, .07], [.18, -.3, .05], [.26, -.46, .06]], .05);
    }
    figurino(r,'kika'); return r.pronto();
  },
  nox() {
    const PT = '#23222f', V = '#1d6a5c', AM = '#e2c184', LI = '#7dffb0', r = new Rig({ sombra: .44 }), o = r.base({ q: .86, om: .4, lo: .17, lp: .105, cab: .56, pe: .4, br: .27 });
    const B = o.corpo; B.sph(PT, .15, .2, .115, 0, .32, 0); B.cyl(PT, .05, .06, .14, 0, .49, 0); B.listra(V, AM, .15, .185, .3, 0, .1, 0, 14); B.rb(V, .2, .18, .05, .02, 0, .3, .105); for (const x of [-.06, .06]) B.box(AM, .035, .175, .054, x, .3, .106); for (const k of [1, -1]) { B.box(V, .035, .24, .02, .085 * k, .41, .07, { rx: -.35 }); B.sph(OURO, .02, .02, .012, .08 * k, .37, .14); }
    B.tor(OURO, .035, .014, 0, .28, .14); B.cyl('#d8472f', .075, .1, .06, 0, .455, .0); B.cyl('#d8472f', .012, .06, .13, .05, .4, .1, { rz: .5, s: 4 }); B.cyl('#d8472f', .012, .06, .13, -.05, .4, .1, { rz: -.5, s: 4 });
    B.rb('#174f48', .13, .14, .04, .02, .13, .04, .15, { ry: .6 }); B.cyl('#b9bcc4', .012, .012, .16, .13, .13, .16); B.tor('#b9bcc4', .03, .012, .13, .22, .16, { a: 4.6, rz: 2 }); B.cyl('#e0662a', .018, .018, .09, -.14, .12, .13);
    for (const s of ['E', 'D']) {
      o['br' + s].sph(PT, .06, .06, .06, 0, -.01, 0).cyl(PT, .042, .036, .27, 0, -.135, 0); o['an' + s].cyl(PT, .036, .04, .24, 0, -.11, 0); mao(o['an' + s], PT, -.26, .062);
      o['pe' + s].listra(V, AM, .115, .15, .4, 0, -.2, 0, 10); const c = o['ca' + s]; c.listra(V, AM, .15, .17, .12, 0, -.05, 0, 10); c.cyl('#d9bd8f', .185, .185, .085, 0, -.14, 0); c.cyl(PT, .05, .05, .2, 0, -.25, 0); c.sph(PT, .1, .075, .15, 0, -.4, .05); for (let i = -1; i < 2; i++) c.sph(PT, .036, .045, .05, i * .055, -.415, .17);
    }
    const C = o.cab; C.sph(PT, .235, .2, .195, 0, .17, 0); C.sph('#2d2b3a', .11, .075, .08, 0, .09, .15); C.sph('#e0857a', .026, .018, .02, 0, .13, .23); C.tubo('#0a0710', [[-.07, .085, .205], [-.03, .062, .226], [0, .075, .23], [.04, .058, .224], [.09, .1, .195]], .007, { s: 5 });
    olho(C, -.095, .19, .155, .068, '#f0b028', { palp: PT, brava: -.12, px: .012, ry: -.28 }); olho(C, .095, .19, .155, .068, '#f0b028', { palp: PT, brava: .12, px: .012, ry: .28 });
    for (const k of [1, -1]) { C.put(G.cyl(0, 1, 4), PT, .14 * k, .38, 0, { rz: -.26 * k, ry: .78 }, [.095, .25, .06]); C.put(G.cyl(0, 1, 4), '#c94a4a', .138 * k, .37, .03, { rz: -.26 * k, ry: .78 }, [.055, .17, .04]); C.tor(OURO, .07, .02, .085 * k, .305, .15, { rx: -.6, ry: .2 * k }); C.sph('#4fe0d0', .06, .06, .03, .085 * k, .305, .152, { rx: -.6, luz: 1 }); for (let i = 0; i < 3; i++) C.cyl('#cfd2e0', .003, .003, .2, .2 * k, .1 + i * .022, .14, { rz: Math.PI / 2 + (.12 - i * .14) * k, ry: -.4 * k, s: 4 }); }
    C.tor(COURO, .212, .018, 0, .275, 0, { rx: Math.PI / 2 - .15 });
    const T = r.mola('cauda', 'corpo', 0, .02, -.14, .16, 1.7, 0, 'y'); T.tubo(PT, [[0, 0, 0], [.06, -.1, -.18], [.18, -.04, -.36], [.24, .2, -.4], [.2, .42, -.34], [.22, .56, -.32]], .036, { n: 26 }); T.push(.23, .58, -.32); T.cyl(OUROE, .045, .038, .09, 0, .04, 0); T.sph(LI, .095, .11, .095, 0, .18, 0, { luz: 1 }); T.luz(0, .18, 0, LI, 1.1); T.pop();
    figurino(r,'nox'); return r.pronto();
  },
  luna() {
    const RO = '#9a5cc4', PL = '#f0c79c', AM = '#e8a81e', RX = '#5b2a6a', r = new Rig({ sombra: .5, segura: 'D' }), o = r.base({ q: .7, om: .34, lo: .185, cab: .47 });
    const B = o.corpo; B.cyl(RX, .15, .17, .2, 0, .05, 0, { fz: .85 }); B.sph(RX, .175, .1, .15, 0, -.03, 0); B.cyl('#4a2458', .12, .13, .2, 0, .22, .01); B.cyl(AM, .165, .19, .24, 0, .25, -.012, { fz: .8 }); B.box(RX, .07, .25, .02, 0, .25, .135); for (const y of [.2, .28]) B.sph(COURO, .016, .016, .01, .07, y, .145);
    for (let i = 0; i < 11; i++) { const a = i / 11 * TAU; B.sph('#ead6bd', .062, .055, .055, Math.sin(a) * .125, .385 + (i % 2) * .015, Math.cos(a) * .1); }
    B.tubo('#e0562a', [[-.14, .38, .08], [-.05, .26, .16], [.08, .1, .18], [.2, -.03, .12]], .015); B.rb('#d9532a', .2, .16, .08, .035, .22, -.1, .11, { ry: .5 }); B.rb('#c2441f', .205, .08, .085, .03, .22, -.06, .113, { ry: .5 }); B.star(AM, .035, .25, -.11, .15, { ry: .5, n: 4 });
    for (const k of [1, -1]) {
      const A = r.mola(k > 0 ? 'asaE' : 'asaD', 'corpo', .05 * k, .3, -.13, .07, 3, k, 'y'), pl = (c, a, b, x, y, z, rz) => A.sph(c, a, b, .016, x * k, y, z, { rz: rz * k, ry: .25 * k, s: 18 });
      pl('#7d3f8c', .27, .36, .24, -.06, 0, .7); pl('#a867b0', .21, .3, .25, -.07, .008, .7); pl('#5c2a6c', .15, .24, .23, -.05, .016, .7); pl('#e9b32c', .085, .1, .3, -.1, .022, .7); pl('#5c2a6c', .075, .085, .275, -.075, .028, .7); pl('#5c2a6c', .15, .24, .23, -.05, -.02, .7); pl('#f2c23a', .1, .12, .3, -.08, -.03, .7); pl('#5c2a6c', .085, .1, .27, -.05, -.036, .7); pl('#7d3f8c', .17, .28, .13, -.33, -.012, .25); pl('#b57abb', .12, .21, .135, -.35, -.004, .25);
    }
    for (const s of ['E', 'D']) {
      o['br' + s].sph(AM, .08, .075, .08, 0, 0, 0).cyl(AM, .068, .075, .25, 0, -.12, 0); o['an' + s].cyl(AM, .078, .072, .1, 0, -.03, 0).cyl(RX, .038, .036, .12, 0, -.12, 0); mao(o['an' + s], PL, -.21, .052);
      const L = o['pe' + s]; L.cyl(RX, .095, .1, .12, 0, -.05, 0).tor('#7a3f8a', .095, .022, 0, -.11, 0, { rx: Math.PI / 2 }); for (let i = 0; i < 4; i++) L.cyl(i % 2 ? RX : '#f1dcc0', .062 - i * .001, .061 - i * .001, .062, 0, -.15 - i * .06, 0); const c = o['ca' + s]; for (let i = 0; i < 2; i++) c.cyl(i % 2 ? RX : '#f1dcc0', .06, .06, .06, 0, -.03 - i * .06, 0); bota(c, '#6b2f58', '#3c2230', -.34, 1.08, .13);
    }
    const D = o.anD; D.push(0, -.24, .03, 0, Math.PI / 2 + .75); D.cyl('#4b4038', .045, .045, .22, 0, .06, 0); D.cyl('#6d5a44', .095, .05, .1, 0, .2, 0); D.cyl(OURO, .1, .1, .025, 0, .26, 0); D.cyl('#fff3b8', .085, .085, .02, 0, .272, 0, { luz: 1 }); D.luz(0, .3, 0, '#ffe08a', 1.3); D.pop();
    const C = o.cab; C.sph(PL, .22, .2, .19, 0, .17, .015); C.sph(RO, .27, .24, .23, 0, .235, -.045); for (const [x, y, z, a, b, c] of [[-.22, .1, .02, .09, .15, .12], [.22, .1, .02, .09, .15, .12], [0, .08, -.17, .22, .17, .1], [-.11, .33, .13, .13, .085, .1], [.1, .345, .12, .15, .08, .1], [-.2, .24, .1, .08, .11, .09], [.21, .24, .1, .075, .11, .09], [-.27, -.0, .02, .06, .06, .07], [.27, -.0, .02, .06, .06, .07]]) C.sph(RO, a, b, c, x, y, z);
    olho(C, -.088, .165, .178, .062, '#c9851d', { cilio: -1, palp: '#7a3d86', pab: 1.05, ry: -.15 }); olho(C, .088, .165, .178, .062, '#c9851d', { cilio: 1, palp: '#7a3d86', pab: 1.05, ry: .15 }); C.sph('#e58a7a', .04, .022, .012, -.14, .095, .172, { ry: -.5 }); C.sph('#e58a7a', .04, .022, .012, .14, .095, .172, { ry: .5 }); C.sph('#d98a78', .016, .012, .014, 0, .125, .208); C.sph('#8a2a3c', .04, .022, .014, .01, .075, .196); C.box('#fff', .04, .01, .01, .01, .09, .204);
    for (const k of [1, -1]) { const A = r.mola(k > 0 ? 'antE' : 'antD', 'cab', .07 * k, .43, .02, .09, 2.1, k * 1.5), p = []; for (let i = 0; i <= 8; i++) { const t = i / 8; p.push([k * (.02 + t * .42), .02 + Math.sin(t * 2.3) * .3, -.03 * t]); } A.tubo('#5b2a6a', p, .012); for (let i = 1; i <= 8; i++) for (const q of [1, -1]) { const l = .1 * Math.sin(i / 8 * 2.6 + .25) + .03; A.sph(i % 2 ? '#b06ad0' : '#9a4fc0', .024, l, .012, p[i][0] + q * .02, p[i][1] + q * l * .55, p[i][2], { rz: -k * (.5 + i * .16) + q * .3, s: 8 }); } }
    figurino(r,'luna'); return r.pronto();
  },
  iris() {
    const PN = '#9a4a2c', PC = '#e3c49a', CP = '#164f49', r = new Rig({ sombra: .5, segura: 'D' }), o = r.base({ q: .62, om: .4, lo: .22, cab: .52, pe: .3, br: .2 });
    const B = o.corpo; B.sph(PC, .2, .27, .17, 0, .18, 0); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; B.sph('#d3ab7c', .055, .1, .04, Math.sin(a) * .17, -.05, Math.cos(a) * .14); } B.cyl('#2c6a5a', .19, .21, .16, 0, .1, 0, { fz: .9 }); B.cyl(COURO, .2, .205, .05, 0, .17, 0, { fz: .9 }); B.rb(COURO, .16, .13, .08, .03, .16, .04, .16, { ry: .6 }); B.box(OURO, .05, .04, .02, .185, .03, .2, { ry: .6 }); B.tubo(COURO, [[-.16, .4, .1], [0, .27, .19], [.15, .1, .19]], .014); selo(B, -.02, .1, .21);
    B.cyl(CP, .13, .27, .16, 0, .38, -.01, { s: 16 }); B.tor(OURO, .27, .012, 0, .3, -.01, { rx: Math.PI / 2 }); B.star(OURO, .05, 0, .38, .2, { n: 4 }); const K = r.mola('_capa', 'corpo', 0, .36, -.08, .04, 1.8, 0, 'y'); for (let i = -4; i <= 4; i++) { const a = i * .3; K.push(0, 0, .02, a); K.put(G.cyl(.45, 1, 6), i % 2 ? CP : '#1b5f56', 0, -.36, -.23, { rx: .3 }, [.13, .74, .035]); K.star(OURO, .035, 0, -.55, -.35, { n: 6, ry: Math.PI }); K.sph(OURO, .1, .016, .02, 0, -.7, -.34); K.pop(); }
    for (const s of ['E', 'D']) {
      const k = s === 'E' ? 1 : -1; o['br' + s].sph(PN, .08, .13, .08, 0, -.08, 0); for (let i = 0; i < 3; i++) o['an' + s].sph(i % 2 ? '#7c3820' : PN, .075 - i * .01, .13, .045, k * (.02 + i * .02), -.06 - i * .05, -.02 * i, { rz: .2 * k }); mao(o['an' + s], '#7c3820', -.2, .055);
      o['pe' + s].sph(PC, .085, .13, .085, 0, -.06, 0).cyl('#d99a5a', .04, .036, .2, 0, -.2, 0); bota(o['ca' + s], '#7c4422', '#3f2416', -.32, 1.12, .17); o['ca' + s].cyl('#965630', .115, .105, .05, 0, -.02, -.02);
    }
    const D = o.anD; D.push(0, -.24, .06, 0, .75); D.tor(OUROE, .06, .012, 0, -.06, 0); D.cyl(OURO, .03, .08, .06, 0, -.14, 0); D.cyl('#8ff5d2', .075, .075, .17, 0, -.255, 0, { luz: 1 }); D.sph('#e8fff6', .045, .06, .045, 0, -.24, .045, { luz: 1 }); D.sph('#123', .009, .012, .006, -.016, -.23, .09); D.sph('#123', .009, .012, .006, .016, -.23, .09); D.cyl(OURO, .09, .1, .045, 0, -.36, 0); for (let i = 0; i < 4; i++) D.cyl(OUROE, .008, .008, .18, Math.cos(i * TAU / 4 + .7) * .088, -.25, Math.sin(i * TAU / 4 + .7) * .088); D.luz(0, -.25, 0, '#7dffcf', 1.7); D.pop();
    const C = o.cab; C.sph(PN, .27, .25, .22, 0, .18, 0); for (const k of [1, -1]) { C.sph(PC, .13, .135, .06, .105 * k, .19, .17, { ry: .25 * k }); for (let i = 0; i < 4; i++) C.sph('#7c3820', .035, .11, .03, (.24 + i * .008) * k, .1 + i * .08, -.02, { rz: -(1.9 - i * .3) * k }); C.put(G.cyl(0, 1, 5), PN, .19 * k, .4, 0, { rz: -.5 * k }, [.07, .2, .05]); }
    olho(C, -.105, .2, .205, .098, '#e08a1a', { alt: 1.05 }); olho(C, .105, .2, .205, .098, '#e08a1a', { alt: 1.05 }); C.tor(OURO, .118, .016, -.105, .2, .245); C.tubo(OURO, [[-.21, .15, .24], [-.25, .02, .2], [-.2, -.1, .16]], .007); C.cyl('#e8a03a', .008, .045, .12, 0, .11, .245, { rx: 2.75, s: 8 }); C.sph('#8a2a2a', .03, .04, .02, 0, .03, .2);
    C.push(.03, .37, -.01, 0, -.08, -.12); C.sph('#25424a', .19, .12, .18, 0, 0, 0); C.sph('#1b3038', .15, .022, .13, 0, -.02, .16); C.sph(OURO, .02, .02, .02, 0, .12, 0); for (let i = 0; i < 4; i++) C.sph(i % 2 ? '#8a2f56' : '#c05a3a', .03, .13 - i * .012, .014, .12 + i * .035, .13 + i * .02, -.03, { rz: -.35 - i * .28 }); C.pop();
    figurino(r,'iris'); return r.pronto();
  },
  nevoa() {
    const AZ = '#48c8c8', CL = '#8be8e4', AE = '#2a8f9c', BR = '#d8f4f0';
    const r = new Rig({ op: .9, sombra: .36, segura: 'D', anim(R, e, S, dt) { const b = R.b, t = R.t; b.corpo.position.y = b.corpo.y0 + Math.sin(t * 2) * .06 - (e.agacha ? .25 : 0) + (e.ar ? .1 : 0); const v = clamp((e.v || 0) / 6), P = e.pose || {}; S('corpo', v * .45, 0, Math.sin(t * 1.1) * .04); S('cab', -v * .3, P.olha || 0, .1 + Math.sin(t) * .05); S('brD', -1.05, 0, -.18); S('anD', -1.35); const p = P.brE && v < .02 ? P.brE : [.4 * v, 0, .75 + Math.sin(t * 2) * .12, -.3]; S('brE', p[0], p[1], p[2]); S('anE', p[3] || 0, 0, .3); return true; } });
    const B = r.osso('corpo', null, 0, .8, 0), C = r.osso('cab', 'corpo', 0, .45, 0); B.cyl(AZ, .11, .13, .24, 0, .24, 0, { fz: .85 }); B.cyl(CL, .045, .05, .1, 0, .41, 0); B.cyl(BR, .06, .17, .05, 0, .36, 0, { fz: .85 }); B.sph(OURO, .024, .03, .015, 0, .35, .13); B.tor(BR, .13, .025, 0, .12, 0, { rx: Math.PI / 2 }); selo(B, .06, .02, .18);
    const saia = (B, y, r1, r2, h, c) => { for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; B.push(0, y, 0, a); B.sph(i % 2 ? c : CL, (r1 + r2) * .28, h * .62, .035, 0, -h / 2, (r1 + r2) / 2, { rx: -Math.atan((r2 - r1) / h) }); B.sph(BR, .055, .022, .03, 0, -h * 1.02, r2 * 1.02); B.pop(); } }; saia(B, .12, .12, .27, .24, AZ); const S2 = r.mola('_saia', 'corpo', 0, -.06, 0, .06, 1.9, 0); saia(S2, .02, .19, .32, .3, AE); S2.cyl(AZ, .2, .1, .3, 0, -.28, 0);
    const T = r.mola('_cauda', '_saia', 0, -.36, 0, .16, 2.2, 1); T.tubo(AZ, [[0, .06, 0], [.02, -.08, -.03], [.08, -.2, -.1], [.02, -.3, -.2], [-.08, -.31, -.18]], t => .13 * (1 - t) + .012, { n: 20 }); T.tubo(CL, [[.1, .1, .05], [.16, -.05, 0], [.1, -.18, -.08], [.18, -.26, -.14]], t => .05 * (1 - t) + .006); T.tubo(CL, [[-.1, .1, .05], [-.15, -.03, .02], [-.08, -.15, -.03], [-.14, -.24, -.06]], t => .05 * (1 - t) + .006);
    for (const [s, k] of [['E', 1], ['D', -1]]) { const a = r.osso('br' + s, 'corpo', .15 * k, .33, 0), f = r.osso('an' + s, 'br' + s, 0, -.2, 0); a.sph(AZ, .06, .06, .06, 0, 0, 0).cyl(AZ, .045, .05, .2, 0, -.1, 0); f.cyl(CL, .05, .1, .13, 0, -.05, 0).tor(BR, .1, .016, 0, -.115, 0, { rx: Math.PI / 2 }).cyl(CL, .03, .028, .1, 0, -.15, 0); mao(f, CL, -.22, .045); }
    const D = r.b.anD.B; D.push(0, -.22, 0, 0, 2.4); D.cyl('#7a5a4a', .013, .013, 1.0, 0, .36, 0); D.push(0, .84, 0); D.listra('#5aa9bd', '#85cfd6', .06, .62, .26, 0, -.1, 0, 12); D.cyl(OURO, .012, .025, .1, 0, .07, 0); for (let i = 0; i < 12; i++) { const a = (i + .5) / 12 * TAU; D.sph(BR, .15, .035, .025, Math.sin(a) * .6, -.24, Math.cos(a) * .6, { ry: a }); } D.pop(); D.pop();
    C.sph(CL, .2, .19, .175, 0, .15, .01); C.sph(AZ, .24, .2, .2, 0, .22, -.05); for (const [x, y, z, a, b, c] of [[-.12, .29, .1, .13, .07, .09], [.1, .3, .1, .14, .07, .09], [-.2, .15, .06, .06, .14, .09], [.2, .15, .06, .06, .14, .09]]) C.sph(AZ, a, b, c, x, y, z); olho(C, -.08, .15, .165, .054, '#1e9a9a', { cilio: -1, ry: -.15 }); olho(C, .08, .15, .165, .054, '#1e9a9a', { cilio: 1, ry: .15 }); C.sph('#1f7a86', .04, .018, .012, 0, .065, .172); C.sph('#e8a0b0', .032, .018, .01, -.13, .09, .15); C.sph('#e8a0b0', .032, .018, .01, .13, .09, .15);
    for (let i = 0; i < 6; i++) { const k = i % 2 ? 1 : -1, H = r.mola('_h' + i, 'cab', (.1 + i * .02) * k, .18, -.1, .12, 1.6 + i * .2, i); H.tubo(i % 3 ? AZ : CL, [[0, .05, 0], [.12 * k, -.1, -.04], [.08 * k, -.28, -.08], [(.2 + i * .02) * k, -.42, -.1], [.14 * k, -.6 - i * .03, -.12], [.26 * k, -.7 - i * .03, -.1]], t => .062 * (1 - t * .9), { n: 20 }); }
    figurino(r,'nevoa'); return r.pronto();
  }
};

function mantaTufo(M) { const MA = '#74203a'; M.push(0, .1, -.12); M.sph(MA, .42, .34, .52, 0, .02, 0, { s: 18 }); for (let i = 0; i < 18; i++) { const a = i / 18 * TAU; if (Math.cos(a) > .82) continue; M.sph(i % 2 ? MA : '#8a2a46', .13, .3, .1, Math.sin(a) * .42, -.26, Math.cos(a) * .54, { ry: a, rx: -.16 }); M.box(OURO, .17, .035, .02, Math.sin(a) * .49, -.5, Math.cos(a) * .62, { ry: a }); for (let j = -1; j < 2; j++) M.box('#e8bd62', .018, .08, .015, Math.sin(a + j * .11) * .5, -.55, Math.cos(a + j * .11) * .63, { ry: a }); } selo(M, .3, .2, .32, .7, 1.4); M.pop(); }

const VILAO = {
  ziper() {
    const VD = '#17685f', VE = '#0d3f42', ZP = '#e8b02c', LR = '#d9682a';
    const r = new Rig({ escala: 1.35, sombra: .62, w: .02, anim(R, e, S, dt) { const v = e.v || 0, t = R.t, p = Math.sin(t * (2.5 + v * .55)), a = clamp(v / 4), g = e.ataca ? 1 : 0; R.b.corpo.position.y = R.b.corpo.y0 + Math.abs(p) * .04 - a * .06; S('corpo', .55 + a * .35, p * .18 * a, p * .16 * a); S('cab', -.6 - a * .3 + (v < .1 ? Math.sin(t * 1.4) * .08 : 0), v < .1 ? Math.sin(t * .7) * .5 : 0, 0); S('boca', .28 + g * .55 + (e.corre ? Math.abs(Math.sin(t * 9)) * .28 : 0)); for (const [s, k] of [['E', 1], ['D', -1]]) { S('pe' + s, -.3 + Math.max(0, p * k) * -.4 * a, 0, k * (.2 + Math.max(0, -p * k) * .55 * a)); S('ca' + s, .45); S('br' + s, e.corre || g ? -1.5 + p * k * .25 : -.6 + p * k * .4 * a, 0, k * .35); S('an' + s, -.5); } return true; } });
    const o = r.base({ q: .78, om: .42, lo: .24, lp: .15, cab: .5, br: .28, pe: .34 }), B = o.corpo; B.sph(VD, .22, .36, .2, 0, .18, 0); B.sph('#5f9a72', .15, .28, .12, 0, .16, .1); for (let i = 0; i < 6; i++) B.box(ZP, .07, .022, .03, 0, -.02 + i * .075, .215 - Math.abs(i - 2.5) * .012); for (let i = 0; i < 4; i++) B.put(G.cyl(0, 1, 4), '#1b2029', 0, .02 + i * .13, -.2, { rx: -1.3 }, [.06, .17, .08]);
    const T = r.mola('cauda', 'corpo', 0, -.05, -.16, .22, 2.6, 0, 'y'); T.tubo(VD, [[0, 0, 0], [0, -.06, -.25], [0, .1, -.52], [0, .4, -.66], [0, .62, -.56], [0, .62, -.44]], t => .15 * (1 - t) + .02, { n: 26 }); for (let i = 0; i < 6; i++) { const t = i / 6; T.put(G.cyl(0, 1, 4), '#1b2029', 0, [.12, .06, .12, .3, .5, .66][i], [-.12, -.3, -.5, -.66, -.7, -.62][i], { rx: [-.4, -.5, -.9, -1.3, -1.5, -.8][i] }, [.05 * (1 - t * .4), .15 * (1 - t * .4), .06]); } T.tubo(ZP, [[.11, 0, -.05], [.09, -.04, -.27], [.06, .1, -.5], [.05, .38, -.6]], .012);
    for (const [s, k] of [['E', 1], ['D', -1]]) {
      o['br' + s].sph(VD, .1, .1, .1, 0, 0, 0).cyl(VD, .07, .06, .3, 0, -.14, 0); const a = o['an' + s]; a.cyl(VD, .06, .065, .26, 0, -.12, 0).cyl('#ece0c4', .085, .085, .09, 0, -.17, 0).cyl('#b8302a', .088, .088, .03, 0, -.17, 0).sph(VE, .1, .08, .08, 0, -.29, 0); for (let i = -1; i < 3; i++) { a.push(i * .05 - .02, -.33, .03, 0, -.25, i * .16); a.cyl(VD, .02, .026, .15, 0, -.05, 0); a.put(G.cyl(1, 0, 6), '#f0e2bd', 0, -.16, 0, {}, [.02, .09, .02]); a.pop(); }
      o['pe' + s].sph(VD, .13, .2, .13, 0, -.13, 0); const c = o['ca' + s]; c.cyl(VD, .07, .06, .16, 0, -.05, 0); c.rb(LR, .2, .16, .36, .06, 0, -.25, .06); c.cyl(LR, .1, .1, .17, 0, -.14, -.03); c.cyl('#ece0c4', .11, .11, .04, 0, -.06, -.03); c.box('#30303a', .15, .035, .36, 0, -.345, .06); for (const z of [-.08, .2]) for (const x of [-.07, .07]) c.cyl('#e8502a', .06, .06, .055, x, -.385, z, { rz: Math.PI / 2 }); for (let i = 0; i < 3; i++) c.box('#fff1d8', .12, .016, .02, 0, -.16 - i * .025, .12 + i * .035);
    }
    const C = o.cab; C.sph(VD, .2, .17, .2, 0, .1, 0); C.rb(VD, .27, .12, .58, .055, 0, .07, .36); C.sph(VD, .15, .09, .1, 0, .11, .62); for (const k of [1, -1]) { C.sph('#081a1c', .025, .02, .02, .06 * k, .185, .66); C.sph(VD, .085, .09, .09, .11 * k, .23, .07); olho(C, .115 * k, .235, .125, .066, '#ffb020', { palp: VE, brava: .4 * k, luz: 1, ry: .15 * k }); C.box(ZP, .02, .03, .52, .13 * k, .015, .38); for (let i = 0; i < 9; i++) C.box('#ffdf7a', .024, .06, .032, .125 * k, -.02, .14 + i * .062); } for (let i = 0; i < 4; i++) C.box('#ffdf7a', .032, .06, .024, -.08 + i * .053, -.02, .645);
    C.sph('#c9302c', .2, .15, .19, 0, .27, -.1); C.sph('#9e2322', .13, .02, .13, 0, .345, .08, { rx: -.15 }); C.sph('#eed9b8', .03, .02, .03, 0, .42, -.1);
    const J = r.osso('boca', 'cab', 0, .01, .06); J.rb(VE, .25, .07, .54, .035, 0, -.05, .29); J.sph('#8a1f38', .1, .02, .24, 0, -.012, .28); J.sph('#e0475a', .06, .025, .24, .01, .005, .36); for (const k of [1, -1]) for (let i = 0; i < 8; i++) J.box('#ffdf7a', .024, .055, .03, .115 * k, .005, .12 + i * .062); J.rb(ZP, .09, .16, .02, .01, 0, -.16, .52); J.box('#7a5210', .04, .07, .024, 0, -.18, .52); J.box(ZP, .03, .08, .025, 0, -.07, .53);
    return r.pronto();
  },
  bambo() {
    const CR = '#e6cfa6', VN = '#8a2430', MR = '#6e4630', r = new Rig({ escala: 1.3, sombra: .5, w: .02, anim(R, e, S, dt) { const t = R.t, b = R.b, v = e.v || 0, g = e.agacha ? 1 : 0, h = e.ar ? 0 : Math.abs(Math.sin(R.f * .5)) * (v > .1 ? .28 : 0) + Math.abs(Math.sin(t * 3)) * .03; b.corpo.position.y = b.corpo.y0 + h - g * .35; for (const s of ['peE', 'peD']) { b[s].position.y = b[s].y0 + h - g * .35; b[s].scale.y = damp(b[s].scale.y, g ? .45 : e.ar ? 1.35 : 1 + h * .5, 14, dt); } S('corpo', g ? .4 : e.ar ? .3 : .08, 0, Math.sin(t * 2.4) * .12); S('cab', 0, Math.sin(t * 1.1) * .5 * (v < .1 ? 1 : .2), Math.sin(t * 1.7) * .25); const w = Math.sin(t * 5); S('peE', e.ar ? -.7 : .1, 0, .15); S('peD', e.ar ? .5 : -.1, 0, -.15); S('caE', 0); S('caD', 0); S('brE', e.corre || e.ar ? -2.7 + w * .25 : -.2, 0, .5 + w * .2); S('brD', e.corre || e.ar ? -2.7 - w * .25 : -.2, 0, -.5 - w * .2); S('anE', -.4, 0, .2); S('anD', -.4, 0, -.2); return true; } });
    const o = r.base({ q: .8, om: .36, lo: .2, lp: .12, cab: .48, br: .3, pe: .4 }), B = o.corpo; B.cyl(VN, .17, .2, .36, 0, .2, 0, { fz: .85 }); B.sph(VN, .2, .1, .17, 0, .02, 0); for (let i = 0; i < 3; i++) B.sph(OURO, .025, .025, .015, 0, .1 + i * .1, .17); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; B.sph(CR, .055, .04, .05, Math.sin(a) * .13, .4, Math.cos(a) * .11); } selo(B, .11, .26, .16, .3);
    for (const s of ['E', 'D']) { const li = (b, y, n, r) => { for (let i = 0; i < n; i++) b.cyl(i % 2 ? VN : CR, r, r, .075, 0, y - i * .075, 0); }; li(o['br' + s], -.03, 4, .055); li(o['an' + s], -.03, 4, .052); mao(o['an' + s], CR, -.36, .085); li(o['pe' + s], -.03, 2, .07); const p = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * TAU * 4; p.push([Math.cos(a) * .065, -.14 - i / 40 * .34, Math.sin(a) * .065]); } o['pe' + s].tubo('#9aa0ac', p, .015, { n: 90, s: 5 }); const c = o['ca' + s]; c.cyl(OURO, .08, .08, .04, 0, -.09, 0); li(c, -.14, 3, .072); c.sph(VN, .1, .08, .17, 0, -.35, .07); for (let i = -1; i < 2; i++) c.sph(CR, .04, .045, .055, i * .062, -.36, .2); }
    const C = o.cab; C.sph(MR, .23, .22, .2, 0, .15, 0); for (const k of [1, -1]) { C.sph(MR, .1, .11, .05, .25 * k, .15, 0); C.sph('#e3a98c', .065, .075, .03, .26 * k, .15, .035); C.sph(CR, .095, .11, .06, .075 * k, .2, .155); } C.sph(CR, .17, .13, .12, 0, .05, .13); C.sph('#5c1520', .12, .085, .05, 0, .02, .215); C.sph('#e86a78', .07, .04, .04, 0, -.02, .235); C.box('#fff6e0', .15, .028, .02, 0, .085, .25); C.sph('#3a2018', .025, .016, .02, 0, .135, .245); olho(C, -.075, .21, .2, .06, '#24140e', { alt: 1.25, px: .015 }); olho(C, .075, .21, .2, .06, '#24140e', { alt: 1.25, px: -.015 });
    C.push(.03, .37, -.02, 0, 0, -.14); C.cyl('#a32a34', .12, .15, .19, 0, .06, 0); C.cyl(OURO, .154, .154, .03, 0, -.02, 0); C.star(OURO, .05, 0, .07, .13); C.tubo(OURO, [[0, .16, 0], [.12, .18, 0], [.19, .1, 0], [.2, 0, 0]], .01); C.sph(OURO, .025, .05, .025, .2, -.03, 0); C.pop();
    const T = r.mola('cauda', 'corpo', 0, 0, -.16, .3, 3, 0, 'y'), p = []; for (let i = 0; i <= 10; i++) { const t = i / 10; p.push([0, -.05 + Math.sin(t * 3.5 - .5) * .2 + t * .42, -t * .55 + Math.max(0, t - .6) * .7]); } T.tubo(x => CR, p, .045, { n: 20 }); for (let i = 1; i < 10; i += 2) T.sph(VN, .056, .04, .056, ...p[i]);
    return r.pronto();
  },
  tufo() {
    const PE = '#d9912e', JB = '#c4701c', CL = '#efcf92', r = new Rig({ escala: 1.35, sombra: .8, w: .02, anim(R, e, S, dt) { const t = R.t, b = R.b, v = e.v || 0, E = e.escondido ? 1 : 0, p = Math.sin(R.f * .8), a = clamp(v / 4); b.corpo.position.y = damp(b.corpo.position.y, b.corpo.y0 - E * .22 + Math.abs(p) * .16 * a, 12, dt); S('corpo', E ? 0 : -.1 - p * .22 * a + (e.ataca ? -.4 : 0), 0, 0); b.cab.position.z = damp(b.cab.position.z, E ? (e.espia ? .2 : -.12) : .34, 7, dt); b.cab.position.y = damp(b.cab.position.y, E ? .02 : .2, 7, dt); S('cab', E ? .1 : .1 + p * .1 * a, e.espia ? Math.sin(t * .8) * .35 : 0, 0); for (const [s, k] of [['E', 1], ['D', -1]]) { b['br' + s].visible = b['pe' + s].visible = !E || !!e.espia; S('br' + s, E ? -1.2 : -.45 - Math.sin(R.f * .8 + k * .3) * .95 * a, 0, k * .12); S('pe' + s, .2 + Math.sin(R.f * .8 + k * .3) * .9 * a, 0, 0); } S('manta', 0, 0, 0); b.manta.scale.y = 1 + Math.sin(t * 1.6) * .02 * (E ? .5 : 1); return true; } });
    const B = r.osso('corpo', null, 0, .5, 0); B.sph(PE, .27, .25, .42, 0, 0, -.05); const M = r.osso('manta', 'corpo', 0, 0, 0); mantaTufo(M);
    for (const [s, k] of [['E', 1], ['D', -1]]) { const a = r.osso('br' + s, 'corpo', .19 * k, -.05, .26); a.cyl(PE, .09, .1, .32, 0, -.17, 0); a.sph(PE, .13, .11, .15, 0, -.36, .04); a.cyl('#6b3a24', .062, .062, .025, 0, -.36, .19, { rx: Math.PI / 2 }); for (const x of [-.02, .02]) for (const y of [-.02, .02]) a.sph('#2c150c', .009, .009, .008, x, -.36 + y, .205); const p = r.osso('pe' + s, 'corpo', .17 * k, -.05, -.32); p.cyl(PE, .1, .1, .32, 0, -.17, 0); p.sph(PE, .12, .1, .16, 0, -.36, .04); }
    const C = r.osso('cab', 'corpo', 0, .2, .34); for (let L = 0; L < 2; L++) for (let i = 0; i < 15; i++) { const a = i / 15 * TAU + L * .2, R = .25 - L * .05; C.push(Math.sin(a) * R, .06 + Math.cos(a) * R, -.05 + L * .07, 0, 0, -a); C.put(G.cyl(0, 1, 6), i % 3 ? JB : PE, 0, .05, 0, { rx: .25 }, [.09, .24, .07]); C.pop(); } C.sph(PE, .22, .2, .18, 0, .06, .05); C.sph(CL, .12, .085, .09, 0, -.02, .19); C.sph('#5a2c1c', .045, .03, .03, 0, .03, .27); C.tubo('#4a2016', [[-.08, -.04, .255], [-.03, -.065, .278], [0, -.03, .285], [.03, -.065, .278], [.08, -.04, .255]], .007, { s: 5 }); for (const k of [1, -1]) { C.sph(PE, .08, .085, .05, .19 * k, .26, .03); C.sph('#8a4a30', .05, .055, .03, .19 * k, .26, .065); olho(C, .1 * k, .12, .19, .07, '#e8961c', { palp: JB, brava: .22 * k, ry: .2 * k, luz: 1 }); for (let i = 0; i < 3; i++) C.cyl('#fff1d0', .003, .003, .2, .17 * k, -.01 - i * .02, .2, { rz: Math.PI / 2 + (i - 1) * .14 * k, s: 4 }); } C.put(G.cyl(1, 0, 5), '#fff6e0', -.05, -.09, .25, {}, [.018, .05, .018]); C.put(G.cyl(1, 0, 5), '#fff6e0', .05, -.09, .25, {}, [.018, .05, .018]);
    const T = r.mola('cauda', 'corpo', 0, .1, -.5, .3, 2, 0, 'y'); T.tubo(PE, [[0, 0, 0], [0, .05, -.2], [0, .28, -.34], [0, .5, -.3]], .035); T.sph(JB, .1, .13, .1, 0, .56, -.29);
    return r.pronto();
  }
};

// Todo herói tem 18 pontos em seis atributos de 1 a 5: um 5, que é o papel dele no grupo, e pelo menos um ponto fraco
const ATR = ['Vida', 'Energia', 'Velocidade', 'Furtividade', 'Conserto', 'Investigação'];
const CORRE = 6.2, ANDA = 3.7, FOLEGO = 100 / 15, VILAO_MAX = 5.9, VILAO_MEIA = 6.2; // m/s antes dos pontos de velocidade; nenhum vilão passa de quem corre
const ATR_FX = ['mais corações e mais tempo protegido depois de um golpe', 'corre por mais tempo sem cansar', 'anda e corre mais rápido', 'vilões demoram mais para ver e ouvir', 'desafios mais curtos e erro com menos barulho', 'sente fusíveis e itens por perto e ilumina mais longe'];
const FICHA = {
  kika: { nome: 'Kika', papel: 'A isca', poder: 'Rebobinar', desc: 'Volta para onde estava 4 segundos atrás.', cd: 18, at: [3, 5, 4, 2, 2, 2], cor: '#c0569b' },
  nox: { nome: 'Nox', papel: 'O inventor', poder: 'Conserto acelerado', desc: 'Mostra os geradores e deixa o próximo conserto bem mais curto. Tem a corrida leve dos gatos.', cd: 28, at: [2, 2, 5, 3, 5, 1], forte: 4, cor: '#2f9a72' },
  luna: { nome: 'Luna', papel: 'A exploradora', poder: 'Luz reveladora', desc: 'Revela fusíveis, itens, segredos e rastros por 12 segundos.', cd: 22, at: [3, 4, 3, 2, 1, 5], cor: '#9a5cc4' },
  iris: { nome: 'Íris', papel: 'A investigadora', poder: 'Visão espiritual', desc: 'Enxerga os vilões através das paredes por 10 segundos.', cd: 22, at: [2, 2, 2, 4, 3, 5], cor: '#c0703a' },
  nevoa: { nome: 'Névoa', papel: 'A misteriosa', poder: 'Forma espectral', desc: 'Atravessa paredes e fica invisível por 5 segundos.', cd: 24, at: [2, 3, 3, 5, 2, 3], cor: '#3fb8bc' }
};
// transforma os pontos em efeito de verdade na partida
function calculaFicha(f) {
  const [vida, ene, vel, fur, con, inv] = f.at;
  f.vida = Math.max(3, vida); f.prot = 1.8 + vida * .4; f.fol = .675 + ene * .21; f.vel = 1.01 + vel * .056 + (f.ligeira || 0); f.fur = .64 + fur * .12; f.rep = con; f.faro = (inv - 1) * 4; f.luz = .7 + inv * .12; f.melhor = f.forte ?? f.at.indexOf(5);
  // o mesmo número que vale na partida aparece na ficha
  const n = (x, c = 1) => x.toFixed(c).replace('.', ','); f.corre = n(CORRE * f.vel); f.vale = [f.vida, n(FOLEGO * f.fol, 0) + ' s', f.corre, Math.round(14 / f.fur) + ' m', con > 4 ? 'fácil' : con > 3 ? 'curto' : con > 2 ? 'discreto' : 'normal', f.faro + ' m'];
}
const FICHAV = {
  ziper: { nome: 'Zíper', titulo: 'Perseguição implacável', dica: 'Rápido em linha reta, mas ruim de curva. Ele fecha passagens com zíperes gigantes.' },
  bambo: { nome: 'Bambo', titulo: 'Salto surpresa', dica: 'Pula por cima de tudo. Quando ele se abaixar, saia do círculo vermelho.' },
  tufo: { nome: 'Tufo', titulo: 'Camuflagem', dica: 'Um dos montes de pano é ele. Olhos espiando? Passe longe ou agachado.' }
};
