// Bonecos 3D dos personagens: malha tirada das folhas de giro, pintada com a frente, o lado e as costas de cada um
'use strict';
const OSSOS = ['corpo', 'cab', 'brE', 'anE', 'brD', 'anD', 'peE', 'caE', 'peD', 'caD'], PAI = { cab: 'corpo', brE: 'corpo', anE: 'brE', brD: 'corpo', anD: 'brD', caE: 'peE', caD: 'peD' };
const _bon = {};
// baixa malha e pintura uma vez só; as chamadas seguintes recebem a mesma promessa
function boneco(k) {
  if (_bon[k]) return _bon[k];
  const url = 'img/bonecos/' + k, v = '?v=1';
  const textura = new Promise((ok, erro) => new THREE.TextureLoader().load(url + '.webp' + v, t => { t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = leve ? 2 : 4; ok(t); }, undefined, erro));
  const p = _bon[k] = Promise.all([fetch(url + '.bin' + v).then(r => { if (!r.ok) throw Error(r.status); return r.arrayBuffer(); }), textura]).then(([b, tex]) => {
    const h = new DataView(b).getUint32(0, true), m = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, h))), n = m.nv; let o = 4 + h;
    const q = new Int16Array(b, o, n * 3), pos = new Float32Array(n * 3); for (let i = 0; i < n * 3; i++) pos[i] = q[i] / 32767 * 3; o += n * 6; o += -o & 3;
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('osso', new THREE.BufferAttribute(new Uint8Array(b, o, n * 4), 4)); o += n * 4; g.setAttribute('peso', new THREE.BufferAttribute(new Uint8Array(b, o, n * 4), 4, true)); o += n * 4; g.setAttribute('ls', new THREE.BufferAttribute(new Int8Array(b, o, n * 2), 2, true)); o += n * 2; o += -o & 3;
    g.setIndex(new THREE.BufferAttribute(new Uint16Array(b, o, m.nt * 3), 1)); g.computeVertexNormals(); _geo['boneco-' + k] = g;
    return _bon[k].pronto = { m, g, tex };
  });
  p.catch(() => { delete _bon[k]; }); return p;
}
function matBoneco(d, r) {
  const u = d.m.uv;
  return new THREE.ShaderMaterial({
    uniforms: Object.assign({}, U, { tPele: { value: d.tex }, uOs: { value: r.mats }, uTint: r.tint, uOp: r.op, uV: { value: new THREE.Vector2(d.m.v[0], d.m.v[1]) }, uAlt: { value: d.m.alt }, uF: { value: new THREE.Vector2(u[0][2], u[0][3]) }, uL: { value: new THREE.Vector2(u[1][2], u[1][3]) }, uC: { value: new THREE.Vector2(u[2][2], u[2][3]) }, uLim: { value: new THREE.Vector4(u[1][0], u[1][0] + u[1][1], u[2][0], u[2][0] + u[2][1]) }, uVento: r.vento, uAura: r.aura }),
    transparent: !!r.fan, side: THREE.FrontSide,
    vertexShader: `attribute vec4 osso,peso;attribute vec2 ls;uniform mat4 uOs[10];uniform vec2 uV,uF,uL,uC;uniform float uAlt,uTime;uniform vec3 uVento;varying vec3 vW,vN,vB;varying vec2 vF,vL,vC;varying float vLado;
void main(){vec3 p=position;float s=ls.y*2.;
mat4 m=uOs[int(osso.x)]*peso.x+uOs[int(osso.y)]*peso.y+uOs[int(osso.z)]*peso.z+uOs[int(osso.w)]*peso.w;
float v=uV.x+(uAlt-p.y)*uV.y;vF=vec2(uF.x+p.x*uF.y,v);vL=vec2(uL.x-p.z*uL.y,v);vC=vec2(uC.x-p.x*uC.y,v);vLado=ls.x;vB=normal;
vec3 q=(m*vec4(p,1.)).xyz;q+=s*(uVento+vec3(sin(uTime*2.3+p.y*4.+p.x*2.),.4*sin(uTime*3.1+p.x*5.),cos(uTime*1.9+p.y*5.))*(.02+.03*length(uVento)));
vN=normalize(mat3(modelMatrix)*(mat3(m)*normal));vec4 w=modelMatrix*vec4(q,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: `precision highp float;varying vec3 vW,vN,vB;varying vec2 vF,vL,vC;varying float vLado;uniform sampler2D tPele;uniform float uOp;uniform vec3 uTint,uAura;uniform vec4 uLim;${GLSL_COMUM}
void main(){vec3 N=normalize(vN),B=normalize(vB),V=cameraPosition-vW;float D=length(V);V/=D;
vec3 a=texture2D(tPele,vF).rgb;if(vLado<0.){vec4 k=texture2D(tPele,vec2(clamp(vC.x,uLim.z,uLim.w),vC.y));a=mix(a,k.rgb,smoothstep(.45,.8,k.a));}
vec4 l=texture2D(tPele,vec2(clamp(vL.x,uLim.x,uLim.y),vL.y));// alfa: onde a vista tem pintura de verdade
vec3 c=mix(a,l.rgb,smoothstep(.62,.86,abs(B.x))*smoothstep(.45,.8,l.a));vec3 alb=c;
vec3 L=mix(uAB,uAT,N.y*.5+.5)*.9+vec3(.34,.30,.29)+uMC*max(0.,dot(N,uMD))*.5;
for(int i=0;i<${LN};i++){vec3 q=uLP[i].xyz-vW;float r=uLP[i].w,k=max(0.,1.-dot(q,q)/(r*r));k*=k;L+=uLC[i]*k*(.42+.5*smoothstep(-.3,.95,dot(N,normalize(q))));}
c*=L*1.12;c*=.8+.22*smoothstep(-.6,.8,N.y);
float rim=pow(1.-max(0.,dot(N,V)),3.);c+=rim*(uMC*.16+alb*.3)*(.4+.6*max(0.,N.y+.3));c+=uAura*(rim*1.6+.07);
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
    this.k = k; this.o = o; this.root = new THREE.Group(); this.t = Math.random() * 9; this.f = 0; this.b = {}; this.tint = { value: new THREE.Color(1, 1, 1) }; this.op = { value: 1 }; this.vento = { value: new V3() }; this.aura = { value: new THREE.Color(0, 0, 0) }; this.mats = OSSOS.map(() => new THREE.Matrix4()); this.fan = 0;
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
    this.op.value = m.fan ? .92 : 1; this.malha = new THREE.Mesh(d.g, matBoneco(d, this)); this.malha.frustumCulled = false; this.root.add(this.malha); this.ossos();
  }
  ossos() { this.esq.updateMatrixWorld(true); OSSOS.forEach((n, i) => { const g = this.b[n], M = this.mats[i]; M.copy(g.matrixWorld); const e = M.elements, [x, y] = g.j; e[12] -= e[0] * x + e[4] * y; e[13] -= e[1] * x + e[5] * y; e[14] -= e[2] * x + e[6] * y; }); }
  // e: {v: velocidade, corre, agacha, ar, pose, ataca, escondido}
  anima(dt, e) {
    if (this.velho) return this.velho.anima(dt, e); if (!this.malha) return;
    this.t += dt; const b = this.b, t = this.t, v = e.v || 0, k = 1 - Math.exp(-dt * 14), R = (n, x, y, z) => { const r = b[n].rotation; r.x += (x - r.x) * k; r.y += ((y || 0) - r.y) * k; r.z += ((z || 0) - r.z) * k; }, Y = (n, y) => { b[n].position.y = damp(b[n].position.y, b[n].y0 + y, 16, dt); };
    const H = this.m.alt, gr = H > 2.15, a = clamp(v / 4.5) * (this.o.passo || 1); this.f += dt * (v > .1 ? 3 + v * (gr ? 1.05 : 1.45) : 0); const f = this.f, s = Math.sin(f), c = Math.cos(f), ag = e.agacha ? 1 : 0, P = e.pose, ata = e.ataca ? 1 : 0;
    this.vento.value.set(0, .05 * a, -.13 * a - (e.ar ? .1 : 0)).multiplyScalar(H / 2);
    if (this.m.bloco) { // Tufo: um monte de pano que salta
      const E = e.escondido ? 1 : 0, p = Math.abs(Math.sin(f * .7)); this.malha.position.y = damp(this.malha.position.y, p * .34 * a, 18, dt); const q = 1 + Math.sin(t * 1.7) * .02 - (a ? (1 - p) * .13 * a : 0); this.malha.scale.set(1 / Math.sqrt(q), damp(this.malha.scale.y, q * (E ? .72 : 1), 9, dt), 1 / Math.sqrt(q)); R('corpo', (a ? Math.cos(f * .7) * .1 * a : 0) + ata * .35, e.espia ? Math.sin(t * .8) * .3 : 0, Math.sin(f * .7) * .07 * a); return this.ossos();
    }
    if (this.fan) { // Névoa flutua
      Y('corpo', .06 + Math.sin(t * 2) * .06 - ag * .25 + (e.ar ? .1 : 0)); R('corpo', a * .38, 0, Math.sin(t * 1.1) * .04); R('cab', -a * .24, 0, Math.sin(t) * .04); R('brE', a * .5, 0, P ? .5 : Math.sin(t * 2) * .1); R('brD', a * .5, 0, P ? -.2 : -Math.sin(t * 2) * .1); R('anE', -.15 * a, 0, P ? .4 + Math.sin(t * 5) * .15 : 0); R('anD', -.15 * a); R('caE', a * .5 + Math.sin(t * 2.6) * .08, 0, Math.sin(t * 1.7) * .1); return this.ossos();
    }
    const cor = e.corre ? 1 : 0, bx = this.o.braco ?? .32;
    Y('corpo', (v > .1 ? Math.abs(c) * .06 * a * H / 1.8 : Math.sin(t * 2.1) * .008) - ag * .2 * H / 1.8 + (e.ar ? .04 : 0)); for (const n of ['peE', 'peD']) Y(n, -ag * .16 * H / 1.8);
    R('corpo', (.05 + cor * .17) * a + ag * .4 + ata * .3, s * .13 * a, Math.sin(t * 1.3) * .012 + s * .03 * a); R('cab', -(.03 + cor * .1) * a - ag * .28 + Math.sin(t * 1.7) * .02 - ata * .2, P ? Math.sin(t * .8) * .16 : -s * .07 * a + (v < .1 && gr ? Math.sin(t * .7) * .35 : 0), P ? .07 : Math.sin(t * .9) * .025 + (v > .1 ? Math.sin(f) * .03 * a : 0));
    if (e.ar) { R('peE', -.75); R('caE', 1); R('peD', .3); R('caD', .6); R('brE', -.5, 0, .5); R('brD', -.5, 0, -.5); R('anE', -.4, 0, .3); R('anD', -.4, 0, -.3); return this.ossos(); }
    const am = .62 + cor * .2; R('peE', -s * am * a - ag * .75); R('peD', s * am * a - ag * .75); R('caE', Math.max(0, c) * (.8 + cor * .5) * a + ag * 1.25); R('caD', Math.max(0, -c) * (.8 + cor * .5) * a + ag * 1.25);
    if (ata || (gr && cor)) { const w = Math.sin(t * 7) * .15; R('brE', -1.25 - ata * .5 + w, 0, -bx * .3); R('brD', -1.25 - ata * .5 - w, 0, bx * .3); R('anE', -.35 - w); R('anD', -.35 + w); }
    else if (P && v < .1) { const q = this.m.capa ? .3 : 1; R('brE', -.15, 0, .75 * q); R('anE', -.15, 0, (.7 + Math.sin(t * 7) * .28) * q); R('brD', .05, 0, bx * .5); R('anD', -.4, 0, .1); }
    else { const w = Math.sin(t * 2.1) * .02; R('brE', s * .75 * a, 0, -bx * (.55 + .45 * a) + w); R('brD', -s * .75 * a, 0, bx * (.55 + .45 * a) - w); R('anE', -(.12 + cor * .75) * a - .06, 0, 0); R('anD', -(.12 + cor * .75) * a - .06, 0, 0); }
    this.ossos();
  }
}
