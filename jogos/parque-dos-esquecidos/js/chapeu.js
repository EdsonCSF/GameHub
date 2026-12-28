// Lucky, a louva-a-deus: o chapéu que distrai os vilões (heroína) e o chapéu arremessado (vilã)
'use strict';
const Chapeu = {
  // cartola modelada, com fita, aba curva e trevo. n: versão da meia-noite
  malha(n, vila) {
    const c = vila ? '#3a2420' : '#1d4a38', aba = n ? '#9a5aff' : OURO, tr = n ? '#b8ff3a' : '#f5c23a';
    return malhaFx(b => {
      b.cyl(n ? '#1a2a2e' : c, .27, .23, .34, 0, .19, 0, { s: 24 }); b.cyl(n ? '#24383c' : c, .4, .4, .03, 0, .02, 0, { s: 28 }); b.tor(aba, .4, .018, 0, .025, 0, { rx: Math.PI / 2 }); b.tor(aba, .268, .014, 0, .36, 0, { rx: Math.PI / 2 });
      b.cyl(vila ? '#a3282f' : '#8a2f35', .243, .238, .075, 0, .075, 0, { s: 24 }); b.sph('#33141c', .2, .03, .2, 0, -.005, 0);
      for (let i = 0; i < 4; i++) b.sph(tr, .042, .042, .02, .045 * Math.cos(i * TAU / 4 + .78), .1 + .045 * Math.sin(i * TAU / 4 + .78), .245, { luz: n ? 1 : 0 }); b.sph(OURO, .02, .02, .025, 0, .1, .26);
    }, { toon: 1 });
  },
  // esconde ou devolve o chapéu que está no corpo de quem jogou
  tira(r, t, v) { const q = r && r.solto && r.solto.find(q => q.t === t); if (q) q.g.scale.setScalar(v ? 1 : .001); },

  // ---------- heroína: o chapéu cai girando e chama a atenção de todos ----------
  distrai() {
    const M = J.M, D = 7, s = Math.sin(camYaw), c = Math.cos(camYaw), L = Math.max(1, M.raio(P.x, 1, P.z, P.x + s * 12, 1, P.z + c * 12, .3, .8) * 12 - .6), p = M.pos(M.perto(P.x + s * L, P.z + c * L, M.alc)), n = J.trevas > 0, cor = n ? '#b8ff3a' : '#ffd86a', x0 = P.x, z0 = P.z, r = P.rig, g = this.malha(n), voo = .5;
    J.isca = { x: p[0], z: p[1] }; this.tira(r, 'h', false); P.yaw = camYaw; Som.fx('chapeu', 1); let caiu = false, som = 0;
    efeito(g, D + voo, (t, dt) => {
      const T = t * (D + voo), k = Math.min(1, T / voo), f = clamp((D + voo - T) * 3); g.position.set(lerp(x0, p[0], k), k < 1 ? 1.7 - k * 1.5 + Math.sin(k * Math.PI) * 1.3 : .18 + Math.abs(Math.sin(T * 5)) * .35 * f, lerp(z0, p[1], k)); g.rotation.set(Math.sin(T * 3) * .25, T * 9, Math.cos(T * 3) * .25); g.scale.setScalar(1.5 * Math.max(.01, f));
      if (!caiu && k >= 1) { caiu = true; Som.fx('chapeuBate', 1, ...p); this.chama(p, D); folhaFx('chapeu', p[0], 1.3, p[1], 4.4, 1.2); chaoFx(p[0], p[1], 5, cor, 3, 1.4); domoFx(p[0], .6, p[1], 7, cor, .9); Par.nuvem(30, p[0], .8, p[1], 4, [cor, '#6ad88a'], { f: 3, r: .16, v: 1.2, sobe: 1 }); }
      if (caiu && (som -= dt) < 0) { som = 1.1; Som.fx('mariposa', .5, ...p); chaoFx(p[0], p[1], 3.2, cor, 1, .8); } if (caiu && Math.random() < dt * 22) Par.solta(p[0] + (Math.random() - .5), .4, p[1] + (Math.random() - .5), 0, 1.4, 0, Math.random() < .5 ? cor : '#6ad88a', { f: Math.random() < .5 ? 3 : 1, r: .13, v: 1, gi: 5 });
      if (t > .98 && r === P.rig) this.tira(r, 'h', true);
    });
    return D;
  },
  chama(p, D) {
    let n = 0; for (const v of J.vil) {
      if (v.calmo || v.s === 'tonto' || Math.hypot(v.x - p[0], v.z - p[1]) > 34) continue; n++; v.isca = J.t + D; v.sus = 0; if (v.s === 'oculto') { v.ouve(p[0], p[1], 99); continue; } if (v.s === 'salto' || v.s === 'foge') continue; if (v.s === 'poleiro' || v.s === 'sobe') { v.e.agacha = false; const q = J.M.pos(J.M.perto(v.x, v.z, J.M.alc)); v.x = q[0]; v.z = q[1]; v.dest = null; }
      const a = Math.random() * TAU; v.muda('investiga', D); v.ax = p[0] + Math.sin(a) * 1.2; v.az = p[1] + Math.cos(a) * 1.2; marca(v, 'olho', '#ffd86a', D); Par.nuvem(6, v.x, 2.4, v.z, 1.2, '#ffd86a', { f: 3, r: .16, v: .8, sobe: 1 });
    }
    avisa(n ? 'Eles foram atrás do chapéu!' : 'O chapéu está dançando', n ? 'Fuja enquanto estão distraídos.' : 'Nenhum vilão por perto.', 1.8);
  },

  // ---------- vilã: arremesso com mira. Bate em objetos, então dá para se proteger ----------
  arremessa(v) {
    const pre = .7, n = v.rig.k.endsWith('-noite'), d = Math.hypot(P.x - v.x, P.z - v.z), t = pre + d / 13, x = P.x + P.vx * t * .35, z = P.z + P.vz * t * .35, a = Math.atan2(x - v.x, z - v.z), cor = n ? '#b07aff' : '#ffb04a';
    v.muda('descansa', 1.5); v.yaw = a; v.e.ataca = true; especialVilao('luckyvila', v.x, v.z, .3); linhaFx(v.x, v.z, x, z, cor, pre); Som.solta('voz-luckyvila-ataque', .7, Som.lugar(v.x, v.z)); avisa('Lucky vai jogar o chapéu!', 'Saia da linha ou fique atrás de algo.', 1.2);
    const g = this.malha(n, 1); g.visible = false; g.scale.setScalar(1.35); let s = 'mira', T = 0, L = 0, vy = 0; const p = { x: v.x, y: 1.05, z: v.z }, r = v.rig;
    const fim = () => { s = 'fim'; g.visible = false; if (v.rig.k === r.k) this.tira(v.rig, 'b', true); };
    efeito(g, 6, (q, dt) => {
      if (s === 'fim') return; T += dt; if (q > .97) return fim();
      if (s === 'mira') { if (['tonto', 'foge'].includes(v.s)) { v.e.ataca = false; return fim(); } if (T < pre) return; v.e.ataca = false; s = 'vai'; g.visible = true; this.tira(v.rig, 'b', false); Som.fx('chapeu', 1, v.x, v.z); p.x = v.x + Math.sin(a) * .5; p.z = v.z + Math.cos(a) * .5; }
      if (s === 'cai') { vy -= 12 * dt; p.y += vy * dt; if (p.y < .05) { p.y = .05; if ((L += dt) > .9) { Par.nuvem(10, p.x, .3, p.z, 2, cor, { f: 3, r: .1, v: .6 }); return fim(); } } else g.rotation.x += dt * 9; g.position.set(p.x, p.y, p.z); return; }
      const V = (n ? 15 : 13) * dt; let nx, nz; if (s === 'vai') { nx = p.x + Math.sin(a) * V; nz = p.z + Math.cos(a) * V; if ((L += V) > 15) { if (!n) { s = 'cai'; vy = 1; L = 0; } else s = 'volta'; } } else { const dx = v.x - p.x, dz = v.z - p.z, m = Math.hypot(dx, dz); if (m < .9) return fim(); nx = p.x + dx / m * V; nz = p.z + dz / m * V; }
      if (J.M.raio(p.x, 1, p.z, nx, 1, nz, .25, .8) < 1) { Som.fx('chapeuBate', 1.2, p.x, p.z); faisca(p.x, 1.05, p.z, cor, 12, 3); s = 'cai'; vy = 3; L = 0; return; }
      p.x = nx; p.z = nz; g.position.set(p.x, p.y, p.z); g.rotation.set(.25, T * 22, .15); if (Math.random() < dt * 40) Par.solta(p.x, p.y, p.z, 0, .3, 0, cor, { r: .12, r1: .02, v: .45, a: .7 });
      if (Math.hypot(P.x - p.x, P.z - p.z) < .85 && P.y < 1.25 && P.inv <= 0 && !P.invis && !P.esc) { Som.fx('chapeuBate', 1.4); if (!(J.trevas > 0)) Som.solta('voz-luckyvila-riso', .7, Som.lugar(v.x, v.z)); v.muda('pausa', 2.4); machuca({ x: p.x - Math.sin(a), z: p.z - Math.cos(a), k: v.k, bravo: v.bravo, muda() { }, tonto(t) { v.tonto(t); } }); s = 'cai'; vy = 3; L = 0; }
    });
  },
  // na Caçada, o jogador arremessa em quem estiver à vista
  caca(C) {
    let b = null; for (const a of C.ativos()) if (a.s !== 'arm' && a.d < 16 && (!b || a.d < b.d) && J.M.raio(P.x, 1, P.z, a.x, 1, a.z, 0, .8) >= .97) b = a; const g = this.malha(C.virou, 1), p = { x: P.x, z: P.z }; let y = b ? Math.atan2(b.x - P.x, b.z - P.z) : camYaw, L = 0, fim = 0; P.yaw = y; Som.fx('chapeu', 1); g.scale.setScalar(1.4); this.tira(P.rig, 'b', false); if (!b) avisa('Chapéu voador', 'Ninguém à vista.', 1.4);
    efeito(g, 1.6, (t, dt) => {
      if (fim) return; if (b) y += clamp(angDiff(y, Math.atan2(b.x - p.x, b.z - p.z)), -3 * dt, 3 * dt); const V = 16 * dt, nx = p.x + Math.sin(y) * V, nz = p.z + Math.cos(y) * V; L += V; const bate = J.M.raio(p.x, 1, p.z, nx, 1, nz, .2, .8) < 1; p.x = nx; p.z = nz; g.position.set(p.x, 1.1, p.z); g.rotation.set(.25, J.t * 22, .15);
      const a = C.ativos().find(a => a.s !== 'arm' && Math.hypot(a.x - p.x, a.z - p.z) < 1.1); if (a) { a.preso = 3.5; Som.fx('chapeuBate', 1.3, a.x, a.z); faisca(a.x, 1.4, a.z, '#ffb04a', 20, 4); } if (a || bate || t > .95) { fim = 1; g.visible = false; if (bate) Som.fx('chapeuBate', 1, p.x, p.z); this.tira(P.rig, 'b', true); }
    });
  }
};
Poder.lucky = () => Chapeu.distrai();
VELV.luckyvila = [2.9, 5.1];
TRUQUE.luckyvila = (v, d, ve) => { if (v.zt < 0 && ve && d > 4 && d < 13 && !P.esc) { v.zt = 5.5; Chapeu.arremessa(v); return true; } };
