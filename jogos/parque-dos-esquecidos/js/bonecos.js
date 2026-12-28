// Personagens modelados em 3D, peça por peça, sem nenhuma imagem colada: a cor e o material ficam nos próprios pontos da malha
'use strict';
const OSSOS = ['corpo', 'cab', 'brE', 'anE', 'brD', 'anD', 'peE', 'caE', 'peD', 'caD'], PAI = { cab: 'corpo', brE: 'corpo', anE: 'brE', brD: 'corpo', anD: 'brD', caE: 'peE', caD: 'peD' };
const _bon = {};
// baixa a escultura uma vez só; as chamadas seguintes recebem a mesma promessa
function boneco(k) {
  if (_bon[k]) return _bon[k];
  const p = _bon[k] = fetch('img/bonecos/' + k + '.bin?v=4').then(r => { if (!r.ok) throw Error(r.status); return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); }).then(b => {
    const h = new DataView(b).getUint32(0, true), m = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, h))), n = m.nv, B = new Uint8Array(b, 4 + h); let o = 0;
    // cada coluna vem separada, guardando só a diferença para o ponto anterior
    const c16 = (d, c, i, e) => { let v = 0; for (let j = 0; j < c; j++) { v = v + B[o + j] + (B[o + c + j] << 8) & 65535; d[j * e + i] = v; } o += c * 2; }, c8 = (d, i) => { let v = 0; for (let j = 0; j < n; j++) d[j * 4 + i] = v = v + B[o + j] & 255; o += n; };
    const g = new THREE.BufferGeometry(), q = new Int16Array(n * 3), cor = new Uint8Array(n * 4), ns = new Int8Array(n * 4), mt = new Uint8Array(n * 4), osso = new Uint8Array(n * 4), peso = new Uint8Array(n * 4), idx = new Uint16Array(m.nt * 3), pos = new Float32Array(n * 3);
    for (let i = 0; i < 3; i++) c16(q, n, i, 3); for (let i = 0; i < 4; i++) c8(cor, i); for (let i = 0; i < 3; i++) c8(ns, i); c8(mt, 0); c8(mt, 1); for (let i = 0; i < 4; i++) c8(osso, i); for (let i = 1; i < 4; i++) c8(peso, i); c16(idx, m.nt * 3, 0, 1);
    for (let j = 0; j < n; j++) peso[j * 4] = 255 - peso[j * 4 + 1] - peso[j * 4 + 2] - peso[j * 4 + 3]; for (let i = 0; i < n * 3; i++) pos[i] = q[i] / 32767 * 3;
    const A = (nome, a, e, norma) => g.setAttribute(nome, new THREE.BufferAttribute(a, e, norma)); A('position', pos, 3); A('cor', cor, 4, true); A('ns', ns, 4, true); A('mt', mt, 4); A('osso', osso, 4); A('peso', peso, 4, true); g.setIndex(new THREE.BufferAttribute(idx, 1)); _geo['boneco-' + k] = g;
    return _bon[k].pronto = { m, g };
  });
  p.catch(() => { delete _bon[k]; }); return p;
}
// materiais: 0 pele, 1 tecido, 2 pelo e cabelo, 3 couro, 4 metal, 5 luz, 6 olho, 7 asa, 8 borracha, 9 xadrez em volta do corpo, 10 xadrez plano, 11 lantejoula, 12 vichy escuro, 13 vichy claro, 14 palha, 15 vichy claro em volta do corpo
function matBoneco(d, r) {
  return new THREE.ShaderMaterial({
    uniforms: Object.assign({}, U, { uOs: { value: r.mats }, uTint: r.tint, uOp: r.op, uAura: r.aura, uNoite: r.noite, uPele: r.pele, uPeleM: r.peleM }), transparent: !!r.fan, side: THREE.FrontSide,
    vertexShader: `attribute vec4 osso,peso,ns,mt,cor;uniform mat4 uOs[28];varying vec3 vW,vN,vK,vO,vA;varying vec4 vC;varying vec2 vM;
void main(){mat4 m=uOs[int(osso.x)]*peso.x+uOs[int(osso.y)]*peso.y+uOs[int(osso.z)]*peso.z+uOs[int(osso.w)]*peso.w;
vO=position;vA=ns.xyz;vC=vec4(pow(cor.rgb,vec3(2.2)),cor.a);vM=vec2(mt.x,mt.y/255.);vN=normalize(mat3(modelMatrix)*(mat3(m)*ns.xyz));vec4 w=modelMatrix*(m*vec4(position,1.));vW=w.xyz;
vK=normalize(vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0])*-.6+normalize(cameraPosition-vW)*.6+vec3(0.,.8,0.));gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader: `precision highp float;varying vec3 vW,vN,vK,vO,vA;varying vec4 vC;varying vec2 vM;uniform float uOp,uNoite;uniform vec3 uTint,uAura;uniform vec4 uPele;uniform float uPeleM;
vec3 gira(vec3 c,float a){vec3 k=vec3(.57735);return max(vec3(0.),c*cos(a)+cross(k,c)*sin(a)+k*dot(k,c)*(1.-cos(a)));}${GLSL_COMUM}
void main(){vec3 N=normalize(vN),V=cameraPosition-vW,K=normalize(vK),alb=vC.rgb,A=abs(vA);float D=length(V),ao=vC.a;V/=D;int M=int(vM.x+.5);
// visual comprado: muda a cor de roupas e acessórios (modo 1 gira o matiz, 2 tinge) e nunca a pele, o pelo ou os olhos; 3 é estátua
if(uPeleM>.5){float lu=dot(alb,vec3(.3,.59,.11));if(uPeleM>2.5)alb=uPele.rgb*(.16+sqrt(lu)*.95);else if(M==1||M==3||M>6)alb=uPeleM<1.5?gira(alb,uPele.x)*uPele.y:mix(alb,uPele.rgb*(.1+pow(lu,.6)*1.5),uPele.a);}

vec2 q=A.y>max(A.x,A.z)?vO.xz:A.x>A.z?vO.zy:vO.xy;float perto=exp(-D*.16),lis=.16,fo=22.,env=0.,vel=0.;// textura fina feita por conta, sem imagem
if(M==9||M==10){vec2 w=(M==9?vec2(atan(vO.x,vO.z+.03)*.26,vO.y):q)/.092,a=abs(fract(w)-.5),b=abs(fract(w+.29)-.5),d=abs(fract(w+.55)-.5);float g=fwidth(w.x)+fwidth(w.y);g=min(g,.12);
vec2 cl=smoothstep(.13+g,.13-g,a),es=smoothstep(.085+g,.085-g,b),vm=smoothstep(.022+g,.022-g,d);if(uPeleM<2.5){alb=mix(alb,alb*2.1+vec3(.10,.07,.035),(cl.x+cl.y)*.42);alb*=1.-(es.x+es.y)*.36;alb=mix(alb,vec3(.42,.035,.03),max(vm.x,vm.y)*.75);}M=1;}
else if(M==11){vec2 w=q*62.;w.x+=.5*mod(floor(w.y),2.);vec2 id=floor(w),f=fract(w)-.5;float h=fract(sin(dot(id,vec2(12.98,78.23)))*43758.5),h2=fract(h*17.3);if(uPeleM<2.5)alb*=.45+1.5*h*h+smoothstep(.93,1.,h)*2.;N=normalize(N+(vec3(h,h2,fract(h*31.7))-.5)*.75*min(1.,perto*1.6));alb*=1.-.45*smoothstep(.34,.5,length(f))*min(1.,perto*1.5);lis=.9;fo=40.;env=1.;}
else if(M==12||M==13||M==15){vec2 w=(M==15?vec2(atan(vO.x,vO.z)*.26,vO.y):q)/.058,g=min(fwidth(w),vec2(.2))+.001,a=abs(fract(w)-.5);vec2 k=smoothstep(.25-g,.25+g,a);float e=(k.x+k.y)*.5;if(uPeleM<2.5)alb=M==12?alb*mix(vec3(1.),vec3(.10,.09,.12),e*.92):mix(vec3(.86,.80,.70),alb,.10+.90*e);M=1;}
else if(M==14){vec2 w=q*26.,id=floor(w),f=fract(w);float h=mod(id.x+id.y,2.);vec2 u=h>.5?f:f.yx;float t=min(1.,.45+perto*1.2);if(uPeleM<2.5)alb*=1.-t*(.62*pow(abs(u.y-.5)*2.,3.)+.28*pow(abs(u.x-.5)*2.,4.)+.10*sin(u.y*25.));N=normalize(N+(h>.5?vec3(0.,u.y-.5,0.):vec3(u.y-.5,0.,u.y-.5))*.5*t);lis=.10;fo=12.;vel=.1;}
if(M==1){vec2 w=q*230.;alb*=1.+perto*(.10*sin(w.x+w.y)*sin(w.x-w.y)+.16*(vn(q*46.)-.5));lis=.05;fo=9.;vel=.28;}
else if(M==2){float f=vn(vec2(q.x*95.+vn(q*9.)*5.,q.y*13.))-.5;alb*=1.+perto*f*.38;lis=.17;fo=16.;vel=.22;N=normalize(N+vec3(f,0.,f)*.2*perto);}
else if(M==3){float f=vn(q*60.)-.5;alb*=1.+perto*f*.2;lis=.34;fo=30.;}
else if(M==4){lis=.9;fo=46.;env=1.;}
else if(M==6){lis=1.2;fo=130.;}
else if(M==7){float f=vn(vec2(q.x*40.,q.y*9.))-.5;alb*=1.+perto*f*.26;lis=.12;vel=.2;}
else if(M==8){lis=.24;fo=26.;}
float dk=dot(N,K),ndv=max(0.,dot(N,V));
vec3 amb=mix(uAB,uAT,N.y*.5+.5)*.72+vec3(.07,.06,.08);
vec3 L=amb*(.25+.75*ao)+vec3(.74,.66,.58)*smoothstep(-.3,.95,dk)*(.45+.55*ao)+uMC*max(0.,dot(N,uMD))*.5*ao;
for(int i=0;i<${LN};i++){vec3 l=uLP[i].xyz-vW;float r=uLP[i].w,k=max(0.,1.-dot(l,l)/(r*r));k*=k;L+=uLC[i]*k*(.26+.62*smoothstep(-.3,.95,dot(N,normalize(l))))*(.4+.6*ao);}
vec3 c=alb*mix(pow(vec3(ao),vec3(.72,1.,.92)),vec3(1.),.35)*L*1.12;
if(M==0)c+=alb*vec3(.20,.06,.03)*smoothstep(.55,0.,abs(dk))*.5;
vec3 H=normalize(K+V);float br=pow(max(0.,dot(N,H)),fo);c+=br*lis*(env>.5?alb*2.2+.1:vec3(.4)+alb*.8)*min(vec3(1.3),L)*(.3+.7*ao);
if(env>.5){vec3 R=reflect(-V,N);float g=smoothstep(-.15,.75,R.y)*.75+.35*smoothstep(.25,.1,abs(R.y+.18))-.18*smoothstep(-.1,-.7,R.y);c=c*.62+alb*(.12+g)*(.35+.65*ao)*(uAT*.5+.55);}
float rim=pow(1.-ndv,3.);c+=rim*(uMC*.16+alb*(.3+vel*2.))*(.35+.65*max(0.,N.y+.35))*ao;c+=vel*alb*pow(1.-ndv,1.5)*.6*L*ao;
c+=uAura*(rim*1.6+.07);c=mix(c,vC.rgb*1.75,vM.y);if(uNoite>.001)c+=uNoite*rim*vec3(.34,.03,.2);c*=uTint;
#ifdef FAN
c=c*.8+alb*.4;
#endif
float fg=1.-exp(-D*D*uFogD*uFogD);c=mix(c,uFogC,fg);c=c/(1.+c*.18);gl_FragColor=vec4(c,uOp);
#include <colorspace_fragment>
}`, defines: r.fan ? { FAN: 1 } : {}
  });
}
// contorno de energia da meia-noite: a mesma malha, um pouco maior, tremulando para cima
function matAura(r, cor) {
  return new THREE.ShaderMaterial({
    uniforms: { uOs: { value: r.mats }, uTime: U.uTime, uFogD: U.uFogD, c: { value: new THREE.Color(cor) }, a: r.brilho }, transparent: true, depthWrite: false, side: THREE.BackSide, blending: THREE.AdditiveBlending,
    vertexShader: `attribute vec4 osso,peso,ns;uniform mat4 uOs[28];uniform float uTime,uFogD,a;varying float vA;
void main(){mat4 m=uOs[int(osso.x)]*peso.x+uOs[int(osso.y)]*peso.y+uOs[int(osso.z)]*peso.z+uOs[int(osso.w)]*peso.w;vec3 p=(m*vec4(position,1.)).xyz,n=normalize(mat3(m)*ns.xyz);
float o=.5+.5*sin(p.x*9.+p.z*7.+sin(p.y*6.-uTime*5.)*1.7-uTime*2.),l=.5+.5*sin(p.y*13.-uTime*8.+p.x*5.);p+=n*(.022+.05*o*l)*a;p.y+=.09*o*l*max(0.,n.y+.4)*a;
vec4 v=modelViewMatrix*vec4(p,1.);float D=length(v.xyz);vA=(.35+.65*o*l)*a*exp(-D*D*uFogD*uFogD*.6);gl_Position=projectionMatrix*v;v.z-=.7;vec4 f=projectionMatrix*v;gl_Position.z=f.z/f.w*gl_Position.w;}`, // atrás do corpo: só aparece em volta dele
    fragmentShader: `uniform vec3 c;varying float vA;void main(){gl_FragColor=vec4(c*vA*.42,1.);
#include <colorspace_fragment>
}`
  });
}
// O mesmo contrato do Rig antigo: root, anima(dt, e), tint, op
class Boneco {
  constructor(k, o = {}) {
    this.k = k; this.o = o; this.root = new THREE.Group(); this.t = Math.random() * 9; this.f = 0; this.b = {}; this.tint = { value: new THREE.Color(1, 1, 1) }; this.op = { value: 1 }; this.vento = { value: new V3() }; this.aura = { value: new THREE.Color(0, 0, 0) }; this.mats = Array.from({ length: 28 }, () => new THREE.Matrix4()); this.solto = []; this.fan = 0; this.noite = { value: 0 }; this.pele = { value: new THREE.Vector4() }; this.peleM = { value: 0 }; if (o.pele) this.pinta(o.pele); this.brilho = { value: 0 }; this.tam = 1; this.vt = 0; this.fx = 0;
    const s = this.sombra = new THREE.Mesh(new THREE.CircleGeometry(1, 20), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: .42, depthWrite: false })); s.rotation.x = -Math.PI / 2; s.position.y = .03; s.scale.setScalar(o.sombra || .5); this.root.add(s); this.veste(k);
  }
  // o: { m: 1 gira o matiz, 2 tinge, 3 pedra; c: cor ou ângulo; f: força }
  pinta(o) { this.peleM.value = o ? o.m : 0; if (!o) return; if (o.m === 1) return this.pele.value.set(o.c, o.f, 0, 0); const c = new THREE.Color(o.c); this.pele.value.set(c.r, c.g, c.b, o.f ?? 1); }
  // troca o corpo (usado também na transformação da meia-noite)
  veste(k) {
    this.k = k; const d = _bon[k]?.pronto; if (d) return this.monta(d);
    boneco(k).then(d => { if (this.k === k) this.monta(d); }).catch(() => { if (this.k !== k) return; if (k.includes('-') && !k.endsWith('-noite')) return this.veste(k.split('-')[0]); if (this.malha || this.velho) return; const f = HEROI[k.replace('-noite', '')] || VILAO[k]; this.velho = f(); this.velho.sombra.visible = false; this.root.add(this.velho.root); });
  }
  monta(d) {
    if (this.malha) { this.malha.removeFromParent(); this.malha.material.dispose(); }
    const m = this.m = d.m, E = this.esq = new THREE.Group(); this.fan = m.fan; this.b = {}; this.p0 = {};
    for (const n of OSSOS) { const g = this.b[n] = new THREE.Group(), j = m.j[n] || m.j.corpo, p = PAI[n] && (m.j[PAI[n]] || m.j.corpo); g.rotation.order = 'YXZ'; g.position.set(j[0] - (p ? p[0] : 0), j[1] - (p ? p[1] : 0), 0); g.y0 = g.position.y; g.j = j; (PAI[n] ? this.b[PAI[n]] : E).add(g); }
    // peças soltas: cada uma pende do seu próprio pivô e balança com mola
    this.solto = (m.s || []).map((q, i) => { const g = new THREE.Group(), o = m.j[q.o] || m.j.corpo; g.rotation.order = 'YXZ'; g.position.set(q.p[0] - o[0], q.p[1] - o[1], q.p[2]); g.j = q.p; (this.b[q.o] || E).add(g); return { g, t: q.t, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, f: i * 1.7, q: Math.sign(q.p[0]) || 1 }; }); this.gy = null;
    this.op.value = m.fan ? .92 : 1; this.malha = new THREE.Mesh(d.g, matBoneco(d, this)); this.malha.frustumCulled = false; this.root.add(this.malha);
    if (this.halo) this.halo.material.dispose(); this.halo = null; const N = this.k.endsWith('-noite') && NOITE[this.k.slice(0, -6)]; this.sombrio = N || null; this.brilho.value = 0;
    if (N) { this.halo = new THREE.Mesh(d.g, matAura(this, N.c)); this.halo.frustumCulled = false; this.halo.renderOrder = 4; this.malha.add(this.halo); }
    this.ossos();
  }
  // um ponto qualquer da pele, na posição em que ele está agora: é de lá que saem as partículas
  ponto(v) {
    const g = this.malha.geometry, P = g.attributes.position, O = g.attributes.osso.array; let L = g.userData.pele;
    if (!L) { const u = new Map(); for (let i = 0; i < P.count; i++) u.set((P.getX(i) * 14 | 0) + ',' + (P.getY(i) * 14 | 0) + ',' + (P.getZ(i) * 14 | 0), i); L = g.userData.pele = [...u.values()]; } // um ponto por cubinho, para sair por igual do corpo todo
    const i = L[Math.random() * L.length | 0]; v.fromBufferAttribute(P, i).applyMatrix4(this.mats[O[i * 4]]); return this.malha.localToWorld(v);
  }
  // à meia-noite o corpo cresce de uma vez, passa um pouco do tamanho e assenta
  cresce(dt) {
    const alvo = this.sombrio ? this.sombrio.t || 1.26 : 1, h = Math.min(dt, .034); this.vt += ((alvo - this.tam) * 90 - this.vt * 9) * h; this.tam += this.vt * h; this.root.scale.setScalar(this.tam); this.brilho.value = damp(this.brilho.value, this.sombrio ? this.op.value : 0, 3, dt); if (this.sombrio) efeitoNoite(this, dt);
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
      else if (k === 'gira') { q.g.rotation.z += dt * (5 + a * 16 + ar * 20) * q.q; continue; } // hélices
      else if (k === 'h') { x = -pulo * .05 * a - ar * .12; z = Math.sin(u * 1.5) * .012; dur = 160; am = 14; } // chapéu
      else if (k === 'f') { y = Math.sin(u * 1.4) * .7; z = Math.sin(u * 1.9) * .15; }
      else { const m = k === 'a' ? .6 : 1; x = -(.1 * a + pulo * .1 * a) * m + Math.sin(u * 1.7) * .03; z = q.q * (pulo * .16 * a + Math.sin(u * 1.5) * .035 + ar * .22) * m; y = -G * .06 * m; dur = 55; am = 6; }
      const h = Math.min(dt, .034); for (const [n, w, v] of [['x', x, 'vx'], ['y', y, 'vy'], ['z', z, 'vz']]) { for (let s = 0; s < 2; s++) { q[v] += ((w - q[n]) * dur - q[v] * am) * h / 2; q[n] += q[v] * h / 2; } q.g.rotation[n] = q[n]; }
    }
    this.ossos();
  }
  // e: {v: velocidade, corre, agacha, ar, pose, ataca, escondido}
  anima(dt, e) {
    if (this.velho) return this.velho.anima(dt, e); if (!this.malha) return; this.cresce(dt);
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
