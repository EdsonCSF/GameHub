// Peças prontas: modelos 3D com cor por vértice e objetos pintados, lidos de dois arquivos compactos
'use strict';
const Pecas = {
  m: null, o: null,
  carrega() { return this.espera ||= Promise.all([this.le('modelos'), this.le('objetos')]).then(([m, o]) => { this.m = this.modelos(m); this.o = this.objetos(o); }).catch(() => { this.espera = null; }); },
  async le(n) { const r = await fetch('img/' + n + '.bin?v=1'); if (!r.ok) throw Error(r.status); const b = await r.arrayBuffer(), h = new DataView(b).getUint32(0, true); return { b, j: JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, h))), o: 4 + h }; },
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
const _gCartaz = Array.from({ length: 8 }, (_, i) => { const g = new THREE.PlaneGeometry(1, 1), u = g.attributes.uv, a = i % 4, b = 1 - (i / 4 | 0); for (let k = 0; k < 4; k++) u.setXY(k, (a + .035 + u.getX(k) * .93) / 4, (b + .035 + u.getY(k) * .93) / 2); return g; });
Build.prototype.poster = function (i, x, y, z, ry = 0, s = 1.3) { return this.put(_gCartaz[i % 8], '#fff', x, y, z, { ry, mapa: 'cartazes' }, [s, s, 1]); };
