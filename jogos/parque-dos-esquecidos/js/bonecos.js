// Bonecos 3D dos personagens: volume fechado esculpido a partir da frente, do lado e das costas das folhas de giro, com pintura própria
'use strict';
const OSSOS = ['corpo', 'cab', 'brE', 'anE', 'brD', 'anD', 'peE', 'caE', 'peD', 'caD'], PAI = { cab: 'corpo', brE: 'corpo', anE: 'brE', brD: 'corpo', anD: 'brD', caE: 'peE', caD: 'peD' };
const _bon = {};
// baixa malha e pintura uma vez só; as chamadas seguintes recebem a mesma promessa
function boneco(k) {
  if (_bon[k]) return _bon[k];
  const url = 'img/bonecos/' + k, v = '?v=2';
  const textura = new Promise((ok, erro) => new THREE.TextureLoader().load(url + '.webp' + v, t => { t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = leve ? 2 : 4; ok(t); }, undefined, erro));
  const p = _bon[k] = Promise.all([fetch(url + '.bin' + v).then(r => { if (!r.ok) throw Error(r.status); return r.arrayBuffer(); }), textura]).then(([b, tex]) => {
    const h = new DataView(b).getUint32(0, true), m = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, h))), n = m.nv; let o = 4 + h;
    const g = new THREE.BufferGeometry(), le = (T, c) => { const a = new T(b, o, c); o += a.byteLength; o += -o & 3; return a; };
    const q = le(Int16Array, n * 3), pos = new Float32Array(n * 3); for (let i = 0; i < n * 3; i++) pos[i] = q[i] / 32767 * 3;
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.BufferAttribute(le(Uint16Array, n * 2), 2, true)); g.setAttribute('ns', new THREE.BufferAttribute(le(Int8Array, n * 4), 4, true)); // normal e quanto o ponto balança
    g.setAttribute('osso', new THREE.BufferAttribute(le(Uint8Array, n * 4), 4)); g.setAttribute('peso', new THREE.BufferAttribute(le(Uint8Array, n * 4), 4, true)); g.setIndex(new THREE.BufferAttribute(le(Uint16Array, m.nt * 3), 1)); _geo['boneco-' + k] = g;
    return _bon[k].pronto = { m, g, tex };
  });
  p.catch(() => { delete _bon[k]; }); return p;
}
function matBoneco(d, r) {
  return new THREE.ShaderMaterial({
    uniforms: Object.assign({}, U, { tPele: { value: d.tex }, uOs: { value: r.mats }, uTint: r.tint, uOp: r.op, uVento: r.vento, uAura: r.aura, uNoite: r.noite }),
    transparent: !!r.fan, side: THREE.FrontSide,
    vertexShader: `attribute vec4 osso,peso,ns;uniform mat4 uOs[18];uniform float uTime;uniform vec3 uVento;varying vec3 vW,vN,vK;varying vec2 vU;
void main(){vec3 p=position;float s=ns.w*2.;vU=uv;
mat4 m=uOs[int(osso.x)]*peso.x+uOs[int(osso.y)]*peso.y+uOs[int(osso.z)]*peso.z+uOs[int(osso.w)]*peso.w;
vec3 q=(m*vec4(p,1.)).xyz;q+=s*(uVento+vec3(sin(uTime*2.3+p.y*4.+p.x*2.),.4*sin(uTime*3.1+p.x*5.),cos(uTime*1.9+p.y*5.))*(.02+.03*length(uVento)));
vN=normalize(mat3(modelMatrix)*(mat3(m)*ns.xyz));vec4 w=modelMatrix*vec4(q,1.);vW=w.xyz;vK=normalize(vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0])*-.55+normalize(cameraPosition-vW)*.55+vec3(0.,.8,0.));gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: `precision highp float;varying vec3 vW,vN,vK;varying vec2 vU;uniform sampler2D tPele;uniform float uOp,uNoite;uniform vec3 uTint,uAura;${GLSL_COMUM}
void main(){vec3 N=normalize(vN),V=cameraPosition-vW,K=normalize(vK);float D=length(V);V/=D;vec3 alb=texture2D(tPele,vU).rgb,c=alb;// vK: luz principal, acima e à esquerda de quem olha
vec3 brasa=vec3(0.);
if(uNoite>.001){// versão da meia-noite dos vilões: corpo sombrio, olhos e cores vivas acesos, veios de luz andando pelo corpo
float mx=max(alb.r,max(alb.g,alb.b)),mn=min(alb.r,min(alb.g,alb.b)),sat=(mx-mn)/(mx+.02),lu=dot(alb,vec3(.3,.59,.11));
float veio=1.-abs(vn(vU*15.+uTime*.07)*2.-1.);veio=smoothstep(.94,1.,veio)*smoothstep(.35,.65,vn(vU*6.-uTime*.15))*(.55+.45*sin(uTime*2.4+vW.y*4.));
float olho=smoothstep(.55,.95,mx)*smoothstep(.7,.95,sat)*step(alb.b,alb.g*1.02)*step(.22,alb.g);
c=mix(c,mix(vec3(lu),alb,.8)*vec3(.42,.27,.5),uNoite);brasa=(vec3(1.7,.12,.34)*veio*.8+alb*vec3(1.25,.55,.3)*olho)*uNoite;}
vec3 L=mix(uAB,uAT,N.y*.5+.5)*.8+vec3(.50,.45,.42)*smoothstep(-.35,.9,dot(N,K))+vec3(.06,.05,.07)+uMC*max(0.,dot(N,uMD))*.5;
for(int i=0;i<${LN};i++){vec3 q=uLP[i].xyz-vW;float r=uLP[i].w,k=max(0.,1.-dot(q,q)/(r*r));k*=k;L+=uLC[i]*k*(.32+.62*smoothstep(-.3,.95,dot(N,normalize(q))));}
c*=L*1.12;c*=.8+.22*smoothstep(-.6,.8,N.y);
float br=pow(max(0.,dot(N,normalize(K+V))),26.);c+=br*.13*(.35+alb)*min(vec3(1.4),L);
float rim=pow(1.-max(0.,dot(N,V)),3.);c+=rim*(uMC*.2+alb*.32)*(.4+.6*max(0.,N.y+.3));c+=uAura*(rim*1.6+.07);c+=brasa+uNoite*rim*vec3(.34,.02,.13);
c*=uTint;
#ifdef FAN
c=c*.8+alb*.4;
#endif
float fg=1.-exp(-D*D*uFogD*uFogD);c=mix(c,uFogC,fg);c=c/(1.+c*.18);gl_FragColor=vec4(c,uOp);
#include <colorspace_fragment>
}`, defines: r.fan ? { FAN: 1 } : {}
  });
}
// O mesmo contrato do Rig antigo: root, anima(dt, e), tint, op
class Boneco {
  constructor(k, o = {}) {
    this.k = k; this.o = o; this.root = new THREE.Group(); this.t = Math.random() * 9; this.f = 0; this.b = {}; this.tint = { value: new THREE.Color(1, 1, 1) }; this.op = { value: 1 }; this.vento = { value: new V3() }; this.aura = { value: new THREE.Color(0, 0, 0) }; this.mats = Array.from({ length: 18 }, () => new THREE.Matrix4()); this.solto = []; this.fan = 0; this.noite = { value: 0 };
    const s = this.sombra = new THREE.Mesh(new THREE.CircleGeometry(1, 20), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: .42, depthWrite: false })); s.rotation.x = -Math.PI / 2; s.position.y = .03; s.scale.setScalar(o.sombra || .5); this.root.add(s); this.veste(k);
  }
  // troca o corpo (usado também na transformação da meia-noite)
  veste(k) {
    this.k = k; const d = _bon[k]?.pronto; if (d) return this.monta(d);
    boneco(k).then(d => { if (this.k === k) this.monta(d); }).catch(() => { if (this.k !== k || this.malha || this.velho) return; const f = HEROI[k.replace('-noite', '')] || VILAO[k]; this.velho = f(); this.velho.sombra.visible = false; this.root.add(this.velho.root); });
  }
  monta(d) {
    if (this.malha) { this.malha.removeFromParent(); this.malha.material.dispose(); }
    const m = this.m = d.m, E = this.esq = new THREE.Group(); this.fan = m.fan; this.b = {}; this.p0 = {};
    for (const n of OSSOS) { const g = this.b[n] = new THREE.Group(), j = m.j[n] || m.j.corpo, p = PAI[n] && (m.j[PAI[n]] || m.j.corpo); g.rotation.order = 'YXZ'; g.position.set(j[0] - (p ? p[0] : 0), j[1] - (p ? p[1] : 0), 0); g.y0 = g.position.y; g.j = j; (PAI[n] ? this.b[PAI[n]] : E).add(g); }
    // peças soltas: cada uma pende do seu próprio pivô e balança com mola
    this.solto = (m.s || []).map((q, i) => { const g = new THREE.Group(), o = m.j[q.o] || m.j.corpo; g.rotation.order = 'YXZ'; g.position.set(q.p[0] - o[0], q.p[1] - o[1], q.p[2]); g.j = q.p; (this.b[q.o] || E).add(g); return { g, t: q.t, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, f: i * 1.7, q: Math.sign(q.p[0]) || 1 }; }); this.gy = null;
    this.op.value = m.fan ? .92 : 1; this.malha = new THREE.Mesh(d.g, matBoneco(d, this)); this.malha.frustumCulled = false; this.root.add(this.malha); this.ossos();
  }
  ossos() {
    this.esq.updateMatrixWorld(true); const M = (g, i) => { const m = this.mats[i]; m.copy(g.matrixWorld); const e = m.elements, [x, y, z = 0] = g.j; e[12] -= e[0] * x + e[4] * y + e[8] * z; e[13] -= e[1] * x + e[5] * y + e[9] * z; e[14] -= e[2] * x + e[6] * y + e[10] * z; };
    OSSOS.forEach((n, i) => M(this.b[n], i)); this.solto.forEach((q, i) => M(q.g, 10 + i));
  }
  // língua, asas, cauda, capa, bolsa e crachá: alvo de cada peça e mola que passa do ponto e volta
  balanca(dt, a, e) {
    const t = this.t, f = this.f, r = this.b.corpo.rotation, c = this.b.cab.rotation, ry = this.root.rotation.y; let giro = this.gy === null ? 0 : ry - this.gy; this.gy = ry; giro = Math.atan2(Math.sin(giro), Math.cos(giro)) / Math.max(dt, .008); this.giro = damp(this.giro || 0, Math.max(-6, Math.min(6, giro)), 10, dt); const G = this.giro, ar = e.ar ? 1 : 0, pulo = Math.abs(Math.sin(f));
    for (const q of this.solto) {
      const u = t + q.f, k = q.t, L = k === 'l', lean = r.x + (L || q.g.parent === this.b.cab ? c.x : 0); let x = 0, y = 0, z = 0, dur = 90, am = 9;
      if (k === 'i' || k === 'b' || L) { const p = k === 'b' ? .55 : 1; x = -Math.max(0, lean) - (.05 + pulo * .34) * a * p - ar * .5 * p - Math.abs(G) * .04; z = (Math.sin(f) * .24 * a + Math.sin(u * 1.6) * .035 + G * .07) * p; if (L) { x -= .06 + Math.sin(u * 2.3) * .07; z += Math.sin(u * 3.1) * .08 + Math.sin(f * 2) * .12 * a; dur = 60; am = 5; } }
      else if (k === 'asaE' || k === 'asaD') { const s = k === 'asaE' ? 1 : -1, bt = ar ? Math.sin(t * 26) * .55 : Math.sin(t * 2.2) * .13 + Math.sin(f * 2) * .16 * a; y = s * (.12 + .3 * a + bt); z = s * (ar ? .25 : -.06 * a + Math.sin(t * 2.2 + .6) * .05); x = .1 * a; dur = 260; am = 22; }
      else if (k === 'capa') { x = .08 + a * .5 + ar * .5 + Math.sin(u * 2.1) * .04 + pulo * .1 * a; z = -G * .06; dur = 50; am = 7; }
      else if (k === 'c') { y = Math.sin(u * 1.9) * .2 + Math.sin(f) * .3 * a - G * .12; x = Math.sin(u * 1.3) * .06 + .1 * a; z = Math.sin(u * 1.5) * .05; dur = 45; am = 7; }
      else if (k === 'f') { y = Math.sin(u * 1.4) * .7; z = Math.sin(u * 1.9) * .15; }
      else { const m = k === 'a' ? .6 : 1; x = -(.1 * a + pulo * .1 * a) * m + Math.sin(u * 1.7) * .03; z = q.q * (pulo * .16 * a + Math.sin(u * 1.5) * .035 + ar * .22) * m; y = -G * .06 * m; dur = 55; am = 6; }
      const h = Math.min(dt, .034); for (const [n, w, v] of [['x', x, 'vx'], ['y', y, 'vy'], ['z', z, 'vz']]) { for (let s = 0; s < 2; s++) { q[v] += ((w - q[n]) * dur - q[v] * am) * h / 2; q[n] += q[v] * h / 2; } q.g.rotation[n] = q[n]; }
    }
    this.ossos();
  }
  // e: {v: velocidade, corre, agacha, ar, pose, ataca, escondido}
  anima(dt, e) {
    if (this.velho) return this.velho.anima(dt, e); if (!this.malha) return;
    this.t += dt; const b = this.b, t = this.t, v = e.v || 0, k = 1 - Math.exp(-dt * 14), R = (n, x, y, z) => { const r = b[n].rotation; r.x += (x - r.x) * k; r.y += ((y || 0) - r.y) * k; r.z += ((z || 0) - r.z) * k; }, Y = (n, y) => { b[n].position.y = damp(b[n].position.y, b[n].y0 + y, 16, dt); };
    const H = this.m.alt, gr = H > 2.15, a = clamp(v / 4.5) * (this.o.passo || 1); this.f += dt * (v > .1 ? 3 + v * (gr ? 1.05 : 1.45) : 0); const f = this.f, s = Math.sin(f), c = Math.cos(f), ag = e.agacha ? 1 : 0, P = e.pose, ata = e.ataca ? 1 : 0;
    this.vento.value.set(0, .05 * a, -.13 * a - (e.ar ? .1 : 0)).multiplyScalar(H / 2);
    if (this.m.bloco) { // Tufo: um monte de pano que salta
      const E = e.escondido ? 1 : 0, p = Math.abs(Math.sin(f * .7)); this.malha.position.y = damp(this.malha.position.y, p * .34 * a, 18, dt); const q = 1 + Math.sin(t * 1.7) * .02 - (a ? (1 - p) * .13 * a : 0); this.malha.scale.set(1 / Math.sqrt(q), damp(this.malha.scale.y, q * (E ? .72 : 1), 9, dt), 1 / Math.sqrt(q)); R('corpo', (a ? Math.cos(f * .7) * .1 * a : 0) + ata * .35, e.espia ? Math.sin(t * .8) * .3 : 0, Math.sin(f * .7) * .07 * a); return this.balanca(dt, a, e);
    }
    if (this.fan) { // Névoa flutua
      Y('corpo', .06 + Math.sin(t * 2) * .06 - ag * .25 + (e.ar ? .1 : 0)); R('corpo', a * .38, 0, Math.sin(t * 1.1) * .04); R('cab', -a * .24, 0, Math.sin(t) * .04); R('brE', a * .5, 0, P ? .5 : Math.sin(t * 2) * .1); R('brD', a * .5, 0, P ? -.2 : -Math.sin(t * 2) * .1); R('anE', -.15 * a, 0, P ? .4 + Math.sin(t * 5) * .15 : 0); R('anD', -.15 * a); R('caE', a * .5 + Math.sin(t * 2.6) * .08, 0, Math.sin(t * 1.7) * .1); return this.balanca(dt, a, e);
    }
    const cor = e.corre ? 1 : 0, bx = this.o.braco ?? .32;
    Y('corpo', (v > .1 ? Math.abs(c) * .06 * a * H / 1.8 : Math.sin(t * 2.1) * .008) - ag * .2 * H / 1.8 + (e.ar ? .04 : 0)); for (const n of ['peE', 'peD']) Y(n, -ag * .16 * H / 1.8);
    R('corpo', (.05 + cor * .17) * a + ag * .4 + ata * .3, s * .13 * a, Math.sin(t * 1.3) * .012 + s * .03 * a); R('cab', -(.03 + cor * .1) * a - ag * .28 + Math.sin(t * 1.7) * .02 - ata * .2, P ? Math.sin(t * .8) * .16 : -s * .07 * a + (v < .1 && gr ? Math.sin(t * .7) * .35 : 0), P ? .07 : Math.sin(t * .9) * .025 + (v > .1 ? Math.sin(f) * .03 * a : 0));
    if (e.ar) { R('peE', -.75); R('caE', 1); R('peD', .3); R('caD', .6); R('brE', -.5, 0, .5); R('brD', -.5, 0, -.5); R('anE', -.4, 0, .3); R('anD', -.4, 0, -.3); return this.balanca(dt, a, e); }
    const am = .62 + cor * .2; R('peE', -s * am * a - ag * .75); R('peD', s * am * a - ag * .75); R('caE', Math.max(0, c) * (.8 + cor * .5) * a + ag * 1.25); R('caD', Math.max(0, -c) * (.8 + cor * .5) * a + ag * 1.25);
    if (ata || (gr && cor)) { const w = Math.sin(t * 7) * .15; R('brE', -1.25 - ata * .5 + w, 0, -bx * .3); R('brD', -1.25 - ata * .5 - w, 0, bx * .3); R('anE', -.35 - w); R('anD', -.35 + w); }
    else if (P && v < .1) { const q = this.m.capa ? .3 : 1; R('brE', -.15, 0, .75 * q); R('anE', -.15, 0, (.7 + Math.sin(t * 7) * .28) * q); R('brD', .05, 0, bx * .5); R('anD', -.4, 0, .1); }
    else { const w = Math.sin(t * 2.1) * .02; R('brE', s * .75 * a, 0, -bx * (.55 + .45 * a) + w); R('brD', -s * .75 * a, 0, bx * (.55 + .45 * a) - w); R('anE', -(.12 + cor * .75) * a - .06, 0, 0); R('anD', -(.12 + cor * .75) * a - .06, 0, 0); }
    this.balanca(dt, a, e);
  }
}
