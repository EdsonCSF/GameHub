// Cenas do trem: chegada, partida e a viagem entre as estações
'use strict';
const Viagem = {
  trilho: ZE + 4.9,
  roda(T, dx) { for (const [g, R] of T.rodas) g.rotation.z -= dx / R; T.gira(); },
  poe(T, x, dt) { const dx = x - T.position.x; T.v = dt ? dx / dt : 0; T.position.x = x; this.roda(T, dx); const l = J.M.lampTrem; l.p.x = x + 2; l.p.z = J.fase === 'viagem' ? this.trilho + 4 : ZE + 2.4; l.r = J.fase === 'viagem' ? 16 : 9; },
  olha(px, py, pz, ax, ay, az, fov = 52) { cam.position.set(px, py, pz); cam.lookAt(ax, ay, az); if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); } },
  inicia(f, fim) { J.fase = f; J.ct = 0; J.ev = {}; J.fimCena = fim; document.body.classList.add('oculta', 'cine'); $('#hud').hidden = true; $('#cartao').hidden = true; cam.clearViewOffset(); J.fase0 = f; },
  termina() { const f = J.fimCena; J.fimCena = null; document.body.classList.remove('cine'); tamanho(); f && f(); },
  uma(k, t, fn) { if (J.ct >= t && !J.ev[k]) { J.ev[k] = 1; fn(); } },
  chegada(fim) { this.inicia('chegada', fim); const T = J.M.trem; T.position.x = -95; T.porta(0); P.rig.root.visible = false; for (const v of J.vil) v.rig.root.visible = false; $('#cena b').textContent = J.M.t.nome; $('#cena small').textContent = 'Estação ' + J.run.n; Som.modo = 'viagem'; Som.fx('apito', .7); },
  partida(fim) { this.inicia('partida', fim); J.p0 = [P.x, P.z]; const T = J.M.trem; T.porta(1); $('#cena b').textContent = ''; $('#cena small').textContent = ''; for (const v of J.vil) if (Math.hypot(v.x - P.x, v.z - P.z) < 9) { v.x = 0; v.z = 41; v.põe(); } },
  perdeu(fim) { this.inicia('perdeu', fim); J.M.trem.porta(0); $('#cena b').textContent = ''; $('#cena small').textContent = ''; Som.fx('apito'); },
  pula() { if (J.fase === 'chegada' && J.ct > .4) { const T = J.M.trem; T.position.x = 0; this.termina(); } else if (J.fase === 'partida' && J.ct > 1) this.termina(); else if (J.fase === 'perdeu' && J.ct > .8) this.termina(); },
  heroi(x, y, z, yaw, dt, v) { const r = P.rig; r.root.visible = true; r.root.position.set(x, y, z); r.root.rotation.y = yaw; r.anima(dt, { v }); },
  passo(dt) {
    J.ct += dt; const t = J.ct, T = J.M.trem, Z = this.trilho, e = v => v * v * (3 - 2 * v); Clima.trem(dt, T, 1.6);
    if (J.fase === 'chegada') {
      const u = clamp(t / 4.3), x = -95 * Math.pow(1 - u, 2.1); this.poe(T, x, dt); if (t > 1.9 && t < 4.1) { if (!J.ev.f) { J.ev.f = 1; Som.fx('freio'); } for (const w of [5.2, 8.3]) for (let i = 0; i < 2; i++) Par.solta(x + w, .15, Z - 1, 3 + Math.random() * 4, 1 + Math.random() * 2.6, -Math.random() * 2, Math.random() < .5 ? '#ffd070' : '#ff8a30', { r: .04, v: .55, g: 9, f: 5 }); treme(.12 * (1 - Math.abs(t - 2.8) / 1.4)); }
      this.uma('sino', 4.2, () => { Som.fx('vapor', 1.6); for (let i = 0; i < 26; i++) Par.solta(-3 + Math.random() * 12, .3, Z - 1.2, (Math.random() - .5) * 2, .5 + Math.random(), -1.5 - Math.random() * 2, '#8a96a8', { r: .4, r1: 1.7, v: 1.9, a: .2, ad: 0, at: 1 }); }); this.uma('porta', 4.5, () => Som.fx('porta')); T.porta(e(clamp((t - 4.5) / .6)));
      const a = clamp((t - 5.1) / 2.3), hz = lerp(Z - .9, ZE - 4, a), hy = a < .22 ? .42 : hz > ZE - 2.1 ? .3 : 0; if (t > 5) this.heroi(0, hy, hz, Math.PI, dt, a < 1 ? 3.6 : 0); if (t > 7.4) return this.termina();
      if (t < 2.5) this.olha(8 - t * .3, 1.5 + t * .1, ZE + 2.2, lerp(-30, 2, e(clamp((t - 1.2) / 1.3))), 1.9, Z + 1.5, 52); else if (t < 5.2) { const k = e(clamp((t - 2.5) / 2.7)); this.olha(lerp(-6.3, -4.6, k), lerp(3, 1.9, k), lerp(ZE - 10, ZE - 7.6, k), lerp(3, .6, k), 1.8, Z, 54); } else { const k = e(clamp((t - 5.2) / 2.2)); this.olha(lerp(1.7, .5, k), lerp(1.3, 1.5, k), hz - lerp(3.6, 4.4, k), 0, hy + 1.05, hz, 46); }
      if (P.agito) P.agito = 0;
    } else if (J.fase === 'partida') {
      const a = clamp(t / 1.3); if (a < 1) { this.heroi(lerp(J.p0[0], 0, clamp(a * 2)), .3 + a * .12, lerp(J.p0[1], Z - .7, a), a < .4 ? Math.atan2(-J.p0[0], Z - J.p0[1]) : 0, dt, 4.6); } else P.rig.root.visible = false; T.porta(1 - e(clamp((t - 1.3) / .45))); this.uma('p', 1.3, () => Som.fx('porta')); this.uma('a', 1.7, () => { Som.fx('apito'); Som.fx('trem', 1); }); const u = Math.max(0, t - 2); this.poe(T, u * u * 3.4, dt); const k = e(clamp(t / 4.6)); this.olha(lerp(-5, -8, k), lerp(1.8, 2.6, k), lerp(ZE - 6, ZE - 8, k), lerp(0, 11, k), 1.9, Z, 54); if (t > 4.7) this.termina();
    } else if (J.fase === 'perdeu') { const u = Math.max(0, t - .3); this.poe(T, u * u * 3.2, dt); const a = Math.atan2(T.position.x - P.x, Z - P.z); P.rig.root.visible = true; P.rig.root.position.set(P.x, P.y, P.z); P.rig.anima(dt, { v: 0 }); const d = Math.hypot(P.x, P.z - ZE) < 16; if (d) { P.rig.root.rotation.y = a; this.olha(P.x - Math.sin(a - .35) * 4.2, P.y + 2, P.z - Math.cos(a - .35) * 4.2, T.position.x * .6, 1.6, Z, 56); } else this.olha(-7, 2.4, ZE - 9, 4 + T.position.x * .4, 2, Z, 56); if (t > 4) this.termina(); }
    else if (J.fase === 'viagem') { // fundo da tela de melhoria
      const v = 15, L = 88; let x = T.position.x + v * dt; if (x > L) { x = -L; J.corteV = ((J.corteV || 0) + 1) % 3; T.position.x = x; } this.poe(T, x, dt); const c = J.corteV || 0, y = Math.sin(t * 9) * .02; if (c === 0) this.olha(x + 13, 2.6 + y, Z + 7.6, x + 1, 2.1, Z, 50); else if (c === 1) this.olha(x - 14, 4.4 + y, Z + 6, x + 4, 2, Z - 1, 50); else this.olha(x + 3, 1.5 + y, Z + 9, x + 1.5, 2.3, Z, 56); if ((J.tic = (J.tic || 0) - dt) < 0) { J.tic = .62; Som.fx('trilho'); }
    }
    J.tremor = Math.max(0, J.tremor - dt * 1.6); if (J.tremor && dados.tremor !== false) { cam.position.x += Math.sin(t * 71) * J.tremor * .15; cam.position.y += Math.cos(t * 63) * J.tremor * .1; } J.M.luzes(cam.position.x * .4 + T.position.x * .6 * (J.fase === 'viagem' ? 1.6 : 0), ZE - 1); U.uFC.value.set(0, 0, 0); J.M.corta(cam.position.x, cam.position.z, D_VER);
  }
};
const D_VER = leve ? 52 : 80, CENAS = { chegada: 1, partida: 1, perdeu: 1, viagem: 1 };
