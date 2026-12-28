// O Parque dos Esquecidos: base de renderização (shader único, construtor de peças)
'use strict';
const V3 = THREE.Vector3, TAU = Math.PI * 2;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
const angDiff = (a, b) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
function rng(seed) { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

const LN = 10; // lâmpadas ativas por quadro
const U = {
 tStone:{value:null},tMetal:{value:pintura('tex/metal',{repete:2})},tStripe:{value:pintura('tex/listra',{repete:2})},tWood:{value:pintura('tex/madeira',{repete:2})},tFabric:{value:pintura('tex/tecido',{repete:2})},tAO:{value:null},tCeu:{value:null},tParede:{value:null},uEC:{value:6},uEP:{value:3},uTarde:{value:0},uMeia:{value:0},
  uTime: { value: 0 }, uFogC: { value: new THREE.Color('#142347') }, uFogD: { value: .0155 },
  uAT: { value: new THREE.Color('#5a78c8') }, uAB: { value: new THREE.Color('#3a2a5c') },
  uMC: { value: new THREE.Color('#8fd8ff') }, uMD: { value: new V3(.35, .7, -.6).normalize() },
  uLP: { value: Array.from({ length: LN }, () => new THREE.Vector4(0, -99, 0, 1)) },
  uLC: { value: Array.from({ length: LN }, () => new V3()) },
  uFP: { value: new V3() }, uFD: { value: new V3(0, 0, -1) }, uFC: { value: new V3() },
  uG1: { value: new THREE.Color('#3b4a72') }, uG2: { value: new THREE.Color('#2b3760') }, uGT: { value: 0 },
  uPR: { value: 1 }, uSkyA: { value: new THREE.Color('#050b22') }, uSkyB: { value: new THREE.Color('#1d3d6e') }, uMoon: { value: new THREE.Color('#8ff0ff') }
};
const GLSL_COMUM = `
uniform sampler2D tStone,tMetal,tStripe,tWood,tFabric,tAO,tCeu;uniform float uTime,uFogD,uGT,uEC,uMeia;uniform vec3 uFogC,uAT,uAB,uMC,uMD,uFP,uFD,uFC,uG1,uG2;
uniform vec4 uLP[${LN}];uniform vec3 uLC[${LN}];
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
`;
function material(o = {}) {
  const def = {};
  for (const k of ['CHAO', 'TOON', 'BRILHO', 'CONTORNO', 'FANTASMA', 'ESPELHO', 'PAREDE', 'OBJETO']) if (o[k]) def[k] = 1;
  const uniforms = Object.assign({}, U, { uPow: o.pow || { value: 1 }, uTint: o.tint || { value: new THREE.Color(1, 1, 1) }, uOp: o.op || { value: 1 }, uW: { value: o.w || .018 } }, o.OBJETO ? { tMapa: { value: o.mapa } } : {});
  return new THREE.ShaderMaterial({
    uniforms, defines: def, side: o.CONTORNO ? THREE.BackSide : o.TOON && !o.FANTASMA ? THREE.FrontSide : THREE.DoubleSide,
    transparent: !!o.FANTASMA, vertexColors: true, depthWrite: true,
    vertexShader: `varying vec3 vW,vN,vC,vLocal;varying vec2 vUv;varying float vMac;uniform float uW;
void main(){vUv=vec2(0.);
#ifdef OBJETO
vUv=uv;
#endif
vLocal=position;vC=color;vMac=0.;if(color.r>2.){vC.r-=4.;vMac=1.;}vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);
#ifdef CONTORNO
w.xyz+=vN*uW;
#endif
vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: `precision highp float;varying vec3 vW,vN,vC,vLocal;varying vec2 vUv;varying float vMac;uniform float uPow,uOp,uEP;uniform vec3 uTint;uniform sampler2D tParede;
#ifdef OBJETO
uniform sampler2D tMapa;
#endif
${GLSL_COMUM}
void main(){vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 V=cameraPosition-vW;float D=length(V);V/=D;vec3 c=vC;
#ifdef BRILHO
c=vC*(.36+uPow*1.25);
#else
#ifdef CONTORNO
c=vC*.10+vec3(.012,.008,.03);
#else
float wet=0.,ou=0.;
#ifdef CHAO
float g=vn(vW.xz*.23)*.6+vn(vW.xz*.9)*.28+vn(vW.xz*3.7)*.12;
vec2 q=vW.xz/1.6;
if(uGT<.5){q.x+=.5*mod(floor(q.y),2.);}
if(uGT>.5&&uGT<1.5){q=vec2(vW.x/.55,vW.z/3.4+h2(vec2(floor(vW.x/.55),3.))*2.);}
vec2 f=abs(fract(q)-.5);float line=smoothstep(.465,.495,max(f.x,f.y));float id=h2(floor(q));
c=mix(uG1,uG2,uGT>2.5&&uGT<3.5?id*.5:uGT>1.5?mod(floor(q.x)+floor(q.y),2.)*.85+.1*id:id*.8);
c*=1.-line*.45;c*=.72+g*.5;
vec3 stone=texture2D(tStone,vW.xz/uEC).rgb;
float ao=texture2D(tAO,clamp(vW.xz/130.+.5,.001,.999)).r;
c=pow(stone,vec3(2.1))*(.7+g*.45)+.006;stone=vec3(dot(stone,vec3(.4)));
c*=ao;wet=smoothstep(.27,.65,g)*ao;
if(uGT>3.5)wet=.55+.45*wet;
if(uGT>2.5&&uGT<3.5){float ag=smoothstep(.5,.56,g),cau=vn(vW.xz*1.7+uTime*.35)*vn(vW.xz*2.3-uTime*.28);
c=mix(c,c*vec3(.12,.5,.42)+vec3(.006,.1,.085)+vec3(.1,.75,.55)*smoothstep(.22,.5,cau)*.5,ag*.92);wet=max(wet,ag);}
N=normalize(vec3((vn(vW.xz*2.3+uTime*.12)-.5)*.05,1.,(vn(vW.xz*2.3+9.)-.5)*.05));
#else
#ifdef ESPELHO
vec3 Re=reflect(-V,N);float qb=h2(floor(vLocal.xy*.9)+floor(vLocal.zy*.7));Re=normalize(Re+(qb-.5)*.16);
vec3 rf=pow(texture2D(tCeu,vec2(.5+atan(Re.x,-Re.z)/3.141593,clamp(.16+Re.y*.7,.02,.98))).rgb,vec3(1.7));
c=vC*.2+rf*.7*mix(uAT,vec3(1.),.4)+uAT*.16*(1.-abs(Re.y));
for(int i=0;i<${LN};i++){vec3 l=uLP[i].xyz-vW;float t=dot(l,Re);if(t>0.){vec3 e=Re*t-l;c+=uLC[i]*exp(-dot(e,e)*1.6)*.32*max(0.,1.-t/40.);}}
vec3 pf=reflect(uFD,N);c+=uFC*pow(max(0.,dot(pf,V)),24.)*.9;
c+=vec3(.5,.65,.75)*smoothstep(.985,1.,sin((vW.x+vW.y*1.4+vW.z)*1.1+uTime*.25))*.35;
#else
vec3 an=abs(N);
#ifdef PAREDE
vec2 pu=vec2((an.x>an.z?vW.z:vW.x)/uEP,vW.y/uEP);c=pow(texture2D(tParede,pu).rgb,vec3(2.1))*vC;c*=.55+.45*smoothstep(0.,1.1,vW.y);
#else
#ifdef OBJETO
c=pow(texture2D(tMapa,vUv).rgb,vec3(2.1))*1.12*vC;c*=.62+.38*smoothstep(0.,.8,vW.y);
#else
vec2 uv=an.y>.71?vLocal.xz:(an.x>an.z?vLocal.zy:vLocal.xy);
#ifdef TOON
vec2 tile=vec2(vC.r>vC.b?1.:0.,vC.g>vC.r?0.:1.);
float cloth=texture2D(tFabric,tile*.5+.012+.475*fract(uv*1.45)).r;
c*=.78+.46*cloth;
#else
float grain=texture2D(tWood,uv*.44).g;
if(vC.b>vC.r)grain=texture2D(tMetal,uv*.48).g;
if(vC.r>.34&&vC.g<.12)grain=texture2D(tStripe,uv*.33).r;
ou=step(.4,vC.r)*step(.15,vC.g)*step(vC.g,vC.r*.62)*step(vC.b,.07);grain=mix(grain,.45+.16*texture2D(tMetal,uv*.48).g,ou);
if(vMac>.5){grain=.12+.62*texture2D(tFabric,vec2(vC.r>vC.b?.5:0.,vC.g>vC.r?0.:.5)+.012+.475*fract(uv*.9)).r;ou=0.;}
c*=.59+grain*.91;
c*=.69+.31*smoothstep(0.,.95,vW.y);
#endif
#endif
#endif
#endif
#endif
#ifndef ESPELHO
c+=ou*vec3(.5,.33,.12)*pow(max(0.,dot(N,normalize(V+vec3(-.45,.8,-.35)))),14.);
vec3 L=mix(uAB,uAT,N.y*.5+.5);float d=dot(N,uMD);
#ifdef TOON
L=L*1.17+vec3(.20,.16,.13)+uMC*max(0.,d)*.67;
#else
L+=uMC*max(d,0.)*.55;
#endif
for(int i=0;i<${LN};i++){vec3 l=uLP[i].xyz-vW;float r=uLP[i].w,a=max(0.,1.-dot(l,l)/(r*r));a*=a;float nl=dot(N,normalize(l));
#ifdef TOON
nl=smoothstep(-.28,.95,nl);
#endif
L+=uLC[i]*a*(.3+.8*max(0.,nl));}
vec3 fv=vW-uFP;float fl=length(fv);fv/=max(fl,.01);float cone=smoothstep(.80,.95,dot(fv,uFD))*max(0.,1.-fl/19.);
#ifdef TOON
cone*=.14;
#endif
L+=uFC*cone*(.35+.75*max(0.,-dot(N,fv)));
c*=L;
#ifdef TOON
c*=.66+.36*max(0.,dot(N,normalize(vec3(-.5,.85,.48)))); c+=vec3(.075,.045,.03)*pow(max(0.,dot(N,normalize(V+vec3(-.45,.74,.39)))),30.);float rim=pow(1.-max(0.,dot(N,V)),3.);c+=rim*(uMC*.19+vC*.19)*(.4+.6*max(0.,N.y+.3));
#endif
#ifdef CHAO
vec3 R=reflect(-V,N);float fr=.25+.75*pow(1.-max(0.,V.y),3.);vec3 S=vec3(0.);
for(int i=0;i<${LN};i++){vec3 l=uLP[i].xyz-vW;float t=dot(l,R);if(t>0.){vec3 e=R*t-l;e.y*=.2;S+=uLC[i]*exp(-dot(e,e)*2.4)*smoothstep(0.,3.,t)*max(0.,1.-t/46.);}}
S+=uMC*.10*smoothstep(-.2,.9,-R.z+R.y*.2);
c+=S*(.07+.93*wet)*fr*1.48*(.15+stone.r*1.7);
#endif
#endif
#endif
#endif
c*=uTint;
#ifdef FANTASMA
c=c*.75+vC*.35;
#endif
float fg=1.-exp(-D*D*uFogD*uFogD);
#ifdef BRILHO
fg*=.55;
#endif
c=mix(c,uFogC,fg);c=c/(1.+c*.18);gl_FragColor=vec4(c,uOp);
#include <colorspace_fragment>
}`
  });
}
// Pontos de luz (lâmpadas, faíscas, fragmentos)
function matPontos(pow) {
  return new THREE.ShaderMaterial({
    uniforms: Object.assign({}, U, { uPow: pow || { value: 1 } }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexColors: true,
    vertexShader: `attribute float tam;varying vec3 vC;varying float vF;uniform float uTime,uPow,uPR,uFogD;
void main(){vec4 w=modelMatrix*vec4(position,1.),m=viewMatrix*w;float D=length(m.xyz);float tw=.82+.18*sin(uTime*3.+position.x*7.3+position.y*3.1+position.z*5.7);
vC=color;vF=exp(-D*D*uFogD*uFogD*.4)*tw*(.43+.65*uPow);gl_Position=projectionMatrix*m;gl_PointSize=clamp(tam*uPR*projectionMatrix[1][1]/D,1.,260.*uPR);}`,
    fragmentShader: `varying vec3 vC;varying float vF;void main(){float d=length(gl_PointCoord-.5)*2.;float a=exp(-d*d*7.)*.6+smoothstep(.24,.12,d);a*=smoothstep(1.,.8,d);gl_FragColor=vec4((vC+smoothstep(.22,.05,d)*.6)*a*vF,1.);
#include <colorspace_fragment>
}`
  });
}
function pontos(lista, pow) {
  const g = new THREE.BufferGeometry(), p = [], c = [], s = [], k = new THREE.Color();
  for (const q of lista) { p.push(q[0], q[1], q[2]); k.set(q[3]); c.push(k.r, k.g, k.b); s.push((q[4] || 1) * 330); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setAttribute('tam', new THREE.Float32BufferAttribute(s, 1));
  return new THREE.Points(g, matPontos(pow));
}

// ---------- geometria ----------
const _geo = {};
const leve = matchMedia('(pointer:coarse)').matches || navigator.maxTouchPoints>0;
const G = {
  get(k, f) { return _geo[k] || (_geo[k] = f()); },
  box: () => G.get('box', () => new THREE.BoxGeometry(1, 1, 1)),
  sph: (s = leve?10:14) => G.get('sph' + s, () => new THREE.SphereGeometry(1, s, Math.max(6, s * .7 | 0))),
  cyl: (a, b, s = leve?9:12, open) => G.get(`cyl${a},${b},${s},${open}`, () => new THREE.CylinderGeometry(a, b, 1, s, 1, !!open)),
  tor: (R, r, a = TAU, s = leve?16:22) => G.get(`tor${R},${r},${a},${s}`, () => new THREE.TorusGeometry(R, r, leve?5:7, s, a)),
  oct: () => G.get('oct', () => new THREE.OctahedronGeometry(1)),
  disc: (s = 18) => G.get('disc' + s, () => new THREE.CircleGeometry(1, s)),
  rbox(w, h, d, r) {
    return G.get(`rb${w},${h},${d},${r}`, () => {
      const seg=leve?3:5,g = new THREE.BoxGeometry(w, h, d, seg, seg, seg), p = g.attributes.position, n = g.attributes.normal, H = [w / 2, h / 2, d / 2], v = [0, 0, 0];
      r = Math.min(r, H[0], H[1], H[2]);
      for (let i = 0; i < p.count; i++) {
        const q = [p.getX(i), p.getY(i), p.getZ(i)], dir = new V3();
        for (let a = 0; a < 3; a++) { const k = Math.round((q[a] / H[a] + 1) * seg/2), e = H[a]; v[a] = leve?[-e,-e+r,e-r,e][k]:[-e, -e + .29 * r, -e + r, e - r, e - .29 * r, e][k]; }
        const c = v.map((x, a) => clamp(x, -H[a] + r, H[a] - r)); dir.set(v[0] - c[0], v[1] - c[1], v[2] - c[2]);
        if (dir.lengthSq() < 1e-9) dir.set(n.getX(i), n.getY(i), n.getZ(i)); dir.normalize();
        p.setXYZ(i, c[0] + dir.x * r, c[1] + dir.y * r, c[2] + dir.z * r); n.setXYZ(i, dir.x, dir.y, dir.z);
      }
      return g;
    });
  },
  estrela(n = 5, ri = .45, e = .2) {
    return G.get(`est${n},${ri},${e}`, () => {
      const s = new THREE.Shape(); for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * TAU + Math.PI / 2, r = i % 2 ? ri : 1; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); }
      return new THREE.ExtrudeGeometry(s, { depth: e, bevelEnabled: false });
    });
  }
};
class Malha {
  constructor() { this.p = []; this.n = []; this.c = []; this.i = []; }
  add(g, m, cor, macio) {
    const p = g.attributes.position, n = g.attributes.normal, b = this.p.length / 3, v = new V3(), nm = new THREE.Matrix3().getNormalMatrix(m), inv = m.determinant() < 0, cv = cor === null && g.attributes.color;
    const f = typeof cor === 'function' ? cor : null, k = new THREE.Color(f || cv ? '#fff' : cor);
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i); if (f) k.set(f(v.x, v.y, v.z)); if (cv) k.fromBufferAttribute(cv, i); if (this.uv) this.uv.push(g.attributes.uv.getX(i), g.attributes.uv.getY(i)); v.applyMatrix4(m); this.p.push(v.x, v.y, v.z);
      v.fromBufferAttribute(n, i).applyMatrix3(nm).normalize(); this.n.push(v.x, v.y, v.z); this.c.push(k.r + (macio ? 4 : 0), k.g, k.b);
    }
    const ix = g.index, N = ix ? ix.count : p.count;
    for (let i = 0; i < N; i += 3) { const a = [0, 1, 2].map(j => b + (ix ? ix.getX(i + j) : i + j)); inv ? this.i.push(a[0], a[2], a[1]) : this.i.push(...a); }
  }
  get vazia() { return !this.p.length; }
  geo() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    if (this.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2)); g.setIndex(this.i); return g;
  }
}
// Construtor: junta muitas peças coloridas em uma única malha
class Build {
  constructor() { this.s = new Malha(); this.g = new Malha(); this.e = new Malha(); this.p = new Malha(); this.mapas = {}; this.pts = []; this.m = new THREE.Matrix4(); this.st = []; }
  push(x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0, s = 1) { this.st.push(this.m.clone()); this.m.multiply(Build.mat([x, y, z], [rx, ry, rz], [s, s, s])); return this; }
  pop() { this.m = this.st.pop(); return this; }
  static mat(p, r, s) { return new THREE.Matrix4().compose(new V3(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r, 'YXZ')), new V3(...s)); }
  put(g, cor, x, y, z, o = {}, s = [1, 1, 1]) { const m = this.m.clone().multiply(Build.mat([x, y, z], [o.rx || 0, o.ry || 0, o.rz || 0], s)); let a = o.luz ? this.g : o.esp ? this.e : o.par ? this.p : this.s; if (o.mapa) { a = this.mapas[o.mapa]; if (!a) { a = this.mapas[o.mapa] = new Malha(); a.uv = []; } } a.add(g, m, cor, o.macio); return this; }
  box(c, w, h, d, x, y, z, o) { return this.put(G.box(), c, x, y, z, o, [w, h, d]); }
  rb(c, w, h, d, r, x, y, z, o) { return this.put(G.rbox(w, h, d, r), c, x, y, z, o); }
  // esferas grandes são pano ou folhagem; as pequenas são rebites e puxadores
  sph(c, a, b, d, x, y, z, o = {}) { if (a > .3 && !o.luz && !o.duro) o = { ...o, macio: 1 }; return this.put(G.sph(o.s), c, x, y, z, o, [a, b, d]); }
  cyl(c, rt, rb, h, x, y, z, o = {}) { const R = Math.max(rt, rb); return this.put(G.cyl(+(rt / R).toFixed(3), +(rb / R).toFixed(3), o.s, o.open), c, x, y, z, o, [R, h, R * (o.fz || 1)]); }
  tor(c, R, r, x, y, z, o = {}) { return this.put(G.tor(1, +(r / R).toFixed(3), o.a, o.s), c, x, y, z, o, [R, R, R * (o.fz || 1)]); }
  disc(c, a, b, x, y, z, o = {}) { return this.put(G.disc(o.s), c, x, y, z, o, [a, b, 1]); }
  star(c, r, x, y, z, o = {}) { return this.put(G.estrela(o.n, o.ri, .12), c, x, y, z, o, [r, r, r]); }
  // tubo por pontos; achatado (fita) quando o.fita
  tubo(c, pts, r, o = {}) {
    const cv = new THREE.CatmullRomCurve3(pts.map(p => new V3(...p))), n = o.n || pts.length * 5, g = new THREE.TubeGeometry(cv, n, 1, o.s || 7, false), P = g.attributes.position, q = new V3(), R = (o.s || 7) + 1;
    for (let i = 0; i <= n; i++) { const t = i / n, k = typeof r === 'function' ? r(t) : r; cv.getPointAt(t, q); for (let j = 0; j < R; j++) { const a = i * R + j; P.setXYZ(a, q.x + (P.getX(a) - q.x) * k * (o.fx || 1), q.y + (P.getY(a) - q.y) * k * (o.fy || 1), q.z + (P.getZ(a) - q.z) * k * (o.fz || 1)); } }
    g.computeVertexNormals(); return this.put(g, c, 0, 0, 0, o);
  }
  // cone/cilindro listrado
  listra(c1, c2, rt, rb, h, x, y, z, n = 12, o = {}) { for (let i = 0; i < n; i++) { const g = G.get(`ls${rt},${rb},${h},${n},${i}`, () => new THREE.CylinderGeometry(rt, rb, h, 2, 1, true, i / n * TAU, TAU / n)); this.put(g, i % 2 ? c2 : c1, x, y, z, o); } return this; }
  luz(x, y, z, c, s) { const v = new V3(x, y, z).applyMatrix4(this.m); this.pts.push([v.x, v.y, v.z, c, s]); return this; }
  malhas(mat, matG, powU, contorno) {
    const r = [];
    if (!this.s.vazia) { const g = this.s.geo(); r.push(new THREE.Mesh(g, mat)); if (contorno) r.push(new THREE.Mesh(g, contorno)); }
    if (!this.g.vazia) r.push(new THREE.Mesh(this.g.geo(), matG));
    if (!this.e.vazia) r.push(new THREE.Mesh(this.e.geo(), material({ ESPELHO: 1 })));
    if (!this.p.vazia) r.push(new THREE.Mesh(this.p.geo(), material({ PAREDE: 1 })));
    for (const k in this.mapas) r.push(new THREE.Mesh(this.mapas[k].geo(), material({ OBJETO: 1, mapa: PIN[k](J.tema) })));
    if (this.pts.length) r.push(pontos(this.pts, powU));
    return r;
  }
}
