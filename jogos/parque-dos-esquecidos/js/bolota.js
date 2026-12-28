// Bolota de Neve e o Akira, a versão da meia-noite dela: a bola que derruba vilões e a sombra que some
'use strict';
const Neve = {
  VEL: 12.5, DURA: 1.5, SUMICO: 5.5,
  // à meia-noite a Bolota vira o Akira, e o especial muda junto
  usa() { return J.trevas > 0 || J.modo === 'lobby' && J.vista ? this.some() : this.rola(); },
  malha() {
    return malhaFx(b => {
      b.sph('#f7efe6', .82, .82, .82, 0, 0, 0, { s: 30 }); for (let i = 0; i < 30; i++) { const y = 1 - (i + .5) / 15, r = Math.sqrt(1 - y * y), a = i * 2.4, t = .3 + (i % 4) * .035; b.sph(i % 3 ? '#fffaf4' : '#eef2fc', t, t, t, Math.cos(a) * r * .58, y * .58, Math.sin(a) * r * .58); }
      for (const k of [1, -1]) { b.cyl('#4e342c', .02, .2, .46, .42 * k, .92, 0, { rz: -.42 * k }); b.cyl('#e0707c', .02, .12, .3, .42 * k, .9, .1, { rz: -.42 * k }); b.sph('#f0528f', .27, .19, .11, .27 * k, .62, .72, { rz: .35 * k }); } b.sph('#ff7ab0', .11, .12, .11, 0, .58, .82);
    });
  },
  rola() {
    const palco = J.modo === 'lobby', o = this.malha(), giro = new THREE.Group(); giro.add(...o.children.slice()); o.add(giro); let T = 0, fim = 0, vira = 0, y = camYaw, nevada = 0; const p = palco ? { x: P.x, z: P.z } : P, feitos = new Set();
    P.yaw = y; P.rola = this.DURA; P.vx = P.vz = 0; const som = Som.ctx && Som.solta('bola-neve-rola', .9); Par.nuvem(24, p.x, .8, p.z, 4, ['#fff', '#cfe6ff'], { f: 3, r: .17, v: 1, sobe: 1 }); chaoFx(p.x, p.z, 2.6, '#bfe4ff', 1, .8);
    const para = bateu => {
      if (fim) return; fim = 1; o.visible = false; P.rola = 0; if (!palco) { P.inv = Math.max(P.inv, .8); P.poder = 0; } try { som && som.stop && som.stop(); } catch (e) { }
      folhaFx('bola-neve', p.x, 1.1, p.z, 4.6, .9); Par.nuvem(leve ? 20 : 40, p.x, .9, p.z, 6, ['#fff', '#cfe6ff', '#ffc4dc'], { f: 3, r: .18, v: 1.1, g: 4 }); chaoFx(p.x, p.z, 4, '#bfe4ff', 1, .9); if (bateu) { Som.solta('bola-neve-bate', .8); treme(.25); }
    };
    efeito(o, this.DURA + .4, (t, dt) => {
      if (fim) return; T += dt; if (T >= this.DURA || (!palco && (J.fase !== 'jogo' || P.presa > 0 || P.esc || P.rebob))) return para(false);
      P.rola = this.DURA - T; if (!palco) { P.inv = Math.max(P.inv, .4); y += clamp(angDiff(y, camYaw), -1.8 * dt, 1.8 * dt); P.yaw = y; } // dá para fazer a curva olhando para o lado
      const V = (palco ? 1.6 : this.VEL) * Math.min(1, .45 + T * 3) * dt, s = Math.sin(y), c = Math.cos(y), x0 = p.x, z0 = p.z; if (palco) { p.x += s * V * Math.sign(.75 - T); p.z += c * V * Math.sign(.75 - T); } else J.M.mover(P, s * V, c * V, .5, P.y, false);
      const andou = Math.hypot(p.x - x0, p.z - z0); if (!palco && T > .12 && andou < V * .35) return para(true); vira += this.VEL * dt / .8; const cresce = Math.min(1, .4 + T * 1.8);
      o.position.set(p.x, (palco ? .16 : P.y) + .85 * cresce, p.z); o.rotation.y = y; giro.rotation.x = vira; o.scale.setScalar(cresce * 1.05);
      for (let i = 0; i < (leve ? 1 : 3); i++) Par.solta(p.x + (Math.random() - .5), .25, p.z + (Math.random() - .5), -s * 2 + (Math.random() - .5) * 2, 1 + Math.random() * 1.6, -c * 2 + (Math.random() - .5) * 2, i ? '#eaf4ff' : '#bfe0ff', { r: .16, r1: .4, v: .6, g: 3, a: .8, ad: 0 }); if ((nevada -= dt) < 0) { nevada = .28; chaoFx(p.x, p.z, 1.5, '#dff0ff', 0, .8); }
      if (!palco) for (const v of J.vil) {
        const dx = v.x - P.x, dz = v.z - P.z, d = Math.hypot(dx, dz) || 1; if (feitos.has(v) || v.calmo || v.y > 1.6 || v.s === 'oculto' || d > 1.9) continue; feitos.add(v); v.tonto(3); const q = { x: v.x, z: v.z }; for (let i = 0; i < 8; i++) J.M.mover(q, (dx / d + s) * .32, (dz / d + c) * .32, .5, 0); v.x = q.x; v.z = q.z;
        Som.solta('bola-neve-bate', 1); treme(.4); faisca(v.x, 1.3, v.z, '#dff0ff', 24, 5); folhaFx('bola-neve', v.x, 1.4, v.z, 3.6, .8); avisa('Strike!', `${FICHAV[v.k].nome} caiu por 3 segundos.`, 1.6);
      }
    });
    return this.DURA;
  },
  some() {
    P.invis = true; Som.solta('akira-some', .9); folhaFx('sumico', P.x, 1.3, P.z, 5, 1.3, { seg: P }); domoFx(P.x, 1.1, P.z, 1.9, '#7a2ad0', .8); chaoFx(P.x, P.z, 3, '#ff6ad8', 2, 1.4); Par.nuvem(leve ? 20 : 40, P.x, 1, P.z, 4, ['#7a2ad0', '#2a0a48', '#ff6ad8'], { r: .4, r1: .05, v: 1.2, at: 1.6, ad: .4 });
    J.isca = { x: P.x, z: P.z }; let n = 0; for (const v of J.vil) if (!v.calmo && v.s !== 'tonto' && v.s !== 'oculto' && Math.hypot(v.x - P.x, v.z - P.z) < 34) { n++; v.isca = J.t + this.SUMICO; v.sus = 0; if (v.s === 'caca') { v.muda('investiga', this.SUMICO); v.ax = P.x; v.az = P.z; } }
    if (n) avisa('O Akira virou sombra', J.trevas > 0 ? 'Eles não veem você chegar. Encoste!' : 'Ninguém vê você por alguns segundos.', 1.8); return this.SUMICO;
  }
};
Poder.bolota = () => Neve.usa();
