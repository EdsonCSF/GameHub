// Peças prontas: modelos 3D com cor por vértice e objetos pintados, lidos de dois arquivos compactos
'use strict';
const Pecas = {
  m: null, o: null, l: null,
  carrega() { return this.espera ||= Promise.all([this.le('modelos'), this.le('objetos')]).then(([m, o]) => { this.m = this.modelos(m); this.o = this.objetos(o); }).catch(() => { this.espera = null; }); },
  async le(n, gz) { const r = await fetch('img/' + n + '.bin?v=1'); if (!r.ok) throw Error(r.status); const b = await (gz ? new Response(r.body.pipeThrough(new DecompressionStream('gzip'))) : r).arrayBuffer(), h = new DataView(b).getUint32(0, true); return { b, j: JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, h))), o: 4 + h }; },
  // peças do lobby: usam uma textura só, com 16 materiais; o que é lâmpada ou tela fica com a cor da célula
  lobby() { return this.esperaL ||= Promise.all([this.le('lobby', 1), this.le('entradas', 1)]).then(l => { const [a, e] = l.map(q => this.lugares(q)); this.l = { m: { ...a.m, ...e.m }, o: a.o }; }).catch(() => { this.esperaL = null; }); },
  lugares({ b, j, o }) {
    const geo = (P, e, W, I, N) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P).map(v => v / 32767 * e), 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(W).map(v => v / 65535), 2)); g.setIndex(new THREE.BufferAttribute(I, 1)); if (N) g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(N).map(v => v / 127), 3)); else g.computeVertexNormals(); return g; }, m = {}, luz = ['#ffd45a', '#8affc0', '#7fd0ff', '#ff8ab0'].map(c => new THREE.Color(c));
    for (const n in j.m) m[n] = j.m[n].map(q => {
      const g = geo(new Int16Array(b, o + q.o[0], q.nv * 3), q.e, new Uint16Array(b, o + q.o[2], q.nv * 2), new Uint16Array(b, o + q.o[3], q.ni), new Int8Array(b, o + q.o[1], q.nv * 3));
      const u = g.attributes.uv, S = new Uint8Array(b, o + q.o[4], q.nv), c = new Float32Array(q.nv * 3); for (let i = 0; i < q.nv; i++) q.z ? luz[Math.min(3, u.getX(i) * 4 | 0)].toArray(c, i * 3) : c.fill(S[i] / 330, i * 3, i * 3 + 3); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return { n: q.n, z: q.z, g };
    });
    return { m, o: j.o.map(q => ({ n: q.n, r: q.r, h: q.h, g: geo(new Int16Array(b, o + q.o[0], q.nv * 3), 3, new Uint16Array(b, o + q.o[1], q.nv * 2), new Uint16Array(b, o + q.o[2], q.ni)) })) };
  },
  modelos({ b, j, o }) {
    const R = {}, k = new THREE.Color();
    for (const n in j) R[n] = j[n].map(q => {
      const a = o + q.o, P = new Int16Array(b, a, q.nv * 3), N = new Int8Array(b, a + q.nv * 6, q.nv * 3), C = new Uint8Array(b, a + q.nv * 9, q.nv * 3), I = new Uint16Array(b, a + q.nv * 12, q.ni), p = new Float32Array(q.nv * 3), c = new Float32Array(q.nv * 3), s = [], g = [];
      for (let i = 0; i < p.length; i++) p[i] = P[i] / 32767 * q.e; for (let i = 0; i < q.nv; i++) { k.setRGB(C[i * 3] / 255, C[i * 3 + 1] / 255, C[i * 3 + 2] / 255, THREE.SRGBColorSpace); c.set([k.r, k.g, k.b], i * 3); }
      // amarelo claro da paleta é lâmpada: vai para a malha que acende
      for (let i = 0; i < q.ni; i += 3) { const v = I[i] * 3, luz = C[v] > 240 && C[v + 1] > 225 && C[v + 2] < 175 || C[v + 1] > 200 && C[v] < 140; (luz ? g : s).push(I[i], I[i + 1], I[i + 2]); }
      const geo = ix => { if (!ix.length) return null; const G_ = new THREE.BufferGeometry(); G_.setAttribute('position', new THREE.BufferAttribute(p, 3)); G_.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(N).map(v => v / 127), 3)); G_.setAttribute('color', new THREE.BufferAttribute(c, 3)); G_.setIndex(ix); return G_; };
      return { n: q.n, t: q.t, s: geo(s), g: geo(g) };
    }); return R;
  },
  objetos({ b, j, o }) {
    const R = {}; for (const T in j) { R[T] = j[T].map(q => { const a = o + q.o, P = new Int16Array(b, a, q.nv * 3), W = new Uint16Array(b, a + q.nv * 6, q.nv * 2), g = new THREE.BufferGeometry(); let f = a + q.nv * 10; f += -(f - o) & 3; g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(P).map(v => v / 32767 * 3), 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(W).map(v => v / 65535), 2)); g.setIndex(new THREE.BufferAttribute(new Uint16Array(b, f, q.ni), 1)); g.computeVertexNormals(); return { n: q.n, r: q.r, h: q.h, g }; }); } return R;
  }
};
// parte do modelo dentro do construtor; o: escala e quais nós entram
Build.prototype.modelo = function (nome, x, y, z, ry = 0, s = 1, quais, solto) { for (const q of Pecas.m?.[nome] || []) { if (quais && !quais(q.n)) continue; this.push(x, y, z, ry, 0, 0, s); const t = solto ? [0, 0, 0] : q.t; if (q.s) this.put(q.s, null, ...t); if (q.g) this.put(q.g, null, ...t, { luz: 1 }); this.pop(); } return this; };
Build.prototype.objeto = function (T, i, x, y, z, ry = 0, s = 1) { const q = Pecas.o?.[T]?.[i]; if (q) this.put(q.g, '#fff', x, y, z, { ry, mapa: 'objetos' }, [s, s, s]); return this; };
// lugar do lobby, com a sombra dos cantos guardada nos pontos; cor tinge só as peças escolhidas (as portas mudam por modo); aberta tira as correntes e gira as folhas
Build.prototype.lugar = function (nome, cor, quais, aberta) {
  for (const q of Pecas.l.m[nome]) { let g = q.g, x = 0, z = 0, ry = 0; if (aberta) { if (/^(Corrente|Cadeado)/.test(q.n)) continue; if (/^Porta_/.test(q.n)) { const h = q.n === 'Porta_D' ? 1.5 : -1.5; ry = Math.sign(h) * 1.9; x = h - h * Math.cos(ry); z = h * Math.sin(ry); } } if (quais && quais(q.n)) { g = g.clone(); const c = g.attributes.color; for (let i = 0; i < c.count; i++) c.setXYZ(i, c.getX(i) * cor.r, c.getY(i) * cor.g, c.getZ(i) * cor.b); } this.put(g, null, x, 0, z, q.z ? { luz: 1 } : { mapa: 'lobby', ry }); } return this;
};
// modelo que veio pronto (entradas dos modos e brinquedos). quais escolhe as peças, d desloca, folha gira cada porta na sua dobradiça
Build.prototype.pronto = function (nome, quais, d = [0, 0, 0], folha = 0) {
  for (const q of Pecas.l.m[nome]) { if (quais && !quais.test(q.n)) continue; let [x, y, z] = d, ry = 0; if (folha && /^Porta_/.test(q.n)) { const k = q.n === 'Porta_D' ? 1 : -1, h = 1.17 * k, w = -.14; ry = folha * k; x += h - h * Math.cos(ry) - w * Math.sin(ry); z += w + h * Math.sin(ry) - w * Math.cos(ry); } this.put(q.g, null, x, y, z, q.z ? { luz: 1, ry } : { mapa: 'lobby', ry }); } return this;
};
Build.prototype.enfeite = function (i, x, y, z, ry = 0, s = 1) { const q = Pecas.l?.o[i]; if (q) this.put(q.g, '#fff', x, y, z, { ry, mapa: 'enfeites' }, [s, s, s]); return this; };
const _gCartaz = Array.from({ length: 8 }, (_, i) => { const g = new THREE.PlaneGeometry(1, 1), u = g.attributes.uv, a = i % 4, b = 1 - (i / 4 | 0); for (let k = 0; k < 4; k++) u.setXY(k, (a + .035 + u.getX(k) * .93) / 4, (b + .035 + u.getY(k) * .93) / 2); return g; });
Build.prototype.poster = function (i, x, y, z, ry = 0, s = 1.3) { return this.put(_gCartaz[i % 8], '#fff', x, y, z, { ry, mapa: 'cartazes' }, [s, s, 1]); };
