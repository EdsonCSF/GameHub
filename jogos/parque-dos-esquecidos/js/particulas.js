// Partículas: um único lote de pontos para brilho, fumaça, folhas, bolhas, estrelas e confetes
'use strict';
const Par = (() => {
  const N = leve ? 420 : 900, g = new THREE.BufferGeometry(), pos = new Float32Array(N * 3).fill(-99), cor = new Float32Array(N * 3), dado = new Float32Array(N * 4), rot = new Float32Array(N), l = Array.from({ length: N }, () => ({ v: 0 })), k = new THREE.Color(); let i = 0;
  const at = (n, a, s) => { const b = new THREE.BufferAttribute(a, s); b.setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, b); return b; }, aP = at('position', pos, 3), aC = at('color', cor, 3), aD = at('dado', dado, 4), aR = at('rot', rot, 1);
  const m = new THREE.ShaderMaterial({
    uniforms: U, transparent: true, depthWrite: false, vertexColors: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendEquation: THREE.AddEquation,
    vertexShader: `attribute vec4 dado;attribute float rot;varying vec3 vC;varying vec3 vD;varying float vR;uniform float uPR,uFogD;void main(){vec4 m=viewMatrix*vec4(position,1.);float D=length(m.xyz);vC=color;vD=vec3(dado.y,dado.z*exp(-D*D*uFogD*uFogD*.5)*smoothstep(.2,1.2,D),dado.w);vR=rot;gl_Position=projectionMatrix*m;gl_PointSize=clamp(dado.x*900.*uPR*projectionMatrix[1][1]/D,0.,420.*uPR);}`,
    fragmentShader: `varying vec3 vC;varying vec3 vD;varying float vR;void main(){vec2 p=(gl_PointCoord-.5)*2.;float c=cos(vR),s=sin(vR);p=mat2(c,-s,s,c)*p;float d=length(p),a;vec3 q=vC;
if(vD.x<.5){a=exp(-d*d*3.6)*smoothstep(1.,.7,d);}
else if(vD.x<1.5){float w=.46*(1.-p.x*p.x);a=smoothstep(w,w-.1,abs(p.y))*step(abs(p.x),1.);q*=1.-.35*smoothstep(.1,.0,abs(p.y));}
else if(vD.x<2.5){a=smoothstep(1.,.93,d)*(.16+smoothstep(.72,.95,d)*.7)+smoothstep(.24,.1,length(p-vec2(-.4,-.45)));}
else if(vD.x<3.5){a=max(0.,1.-d)*(smoothstep(.16,.0,abs(p.x)*abs(p.y)*3.+.02*d)+exp(-d*d*14.));}
else if(vD.x<4.5){a=step(abs(p.x),.62)*step(abs(p.y),.4);}
else {a=smoothstep(.2,.0,abs(p.y))*smoothstep(1.,.1,abs(p.x));}
a*=vD.y;gl_FragColor=vec4(q*a,a*(1.-vD.z));
#include <colorspace_fragment>
}`
  });
  const o = new THREE.Points(g, m); o.frustumCulled = false; o.renderOrder = 5;
  return {
    o,
    // forma: 0 brilho/fumaça, 1 folha, 2 bolha, 3 estrela, 4 papel, 5 risco
    solta(x, y, z, vx, vy, vz, c, o = {}) { const q = l[i]; q.x = x; q.y = y; q.z = z; q.vx = vx; q.vy = vy; q.vz = vz; q.t = 0; q.v = o.v || 1; q.r = o.r || .12; q.r1 = o.r1 ?? q.r; q.f = o.f || 0; q.a = o.a ?? 1; q.ad = o.ad ?? 1; q.g = o.g || 0; q.at = o.at || 0; q.gi = o.gi || 0; q.on = o.on || 0; q.ent = o.ent || .12; q.alvo = o.alvo || null; q.ro = Math.random() * 6; k.set(c); q.c = [k.r, k.g, k.b]; i = (i + 1) % N; },
    nuvem(n, x, y, z, f, c, o = {}) { for (let j = 0; j < n; j++) { const a = Math.random() * TAU, e = Math.random() * 2 - (o.meio ? .3 : 1), h = Math.sqrt(Math.max(0, 1 - e * e)), s = f * (.35 + Math.random() * .65); this.solta(x, y, z, Math.sin(a) * h * s, e * s + (o.sobe || 0), Math.cos(a) * h * s, Array.isArray(c) ? c[j % c.length] : c, o); } },
    passo(dt) {
      for (let j = 0; j < N; j++) { const q = l[j]; if (!q.v) continue; q.t += dt; if (q.t >= q.v) { q.v = 0; pos[j * 3 + 1] = -99; dado[j * 4 + 2] = 0; continue; } if (q.alvo) { const a = q.alvo, e = q.t / q.v * 9; q.vx += ((a.x - q.x) * e - q.vx) * dt * 5; q.vy += (((a.y || 0) + 1 - q.y) * e - q.vy) * dt * 5; q.vz += ((a.z - q.z) * e - q.vz) * dt * 5; } q.vy -= q.g * dt; const f = Math.exp(-q.at * dt); q.vx *= f; q.vy *= f; q.vz *= f; q.x += (q.vx + (q.on ? Math.sin(q.t * 2.1 + q.ro) * q.on : 0)) * dt; q.y += q.vy * dt; q.z += (q.vz + (q.on ? Math.cos(q.t * 1.7 + q.ro) * q.on : 0)) * dt; if (q.g > 0 && q.y < .04) { q.y = .04; q.vy *= -.3; q.vx *= .5; q.vz *= .5; } const t = q.t / q.v; pos[j * 3] = q.x; pos[j * 3 + 1] = q.y; pos[j * 3 + 2] = q.z; cor.set(q.c, j * 3); dado[j * 4] = q.r + (q.r1 - q.r) * t; dado[j * 4 + 1] = q.f; dado[j * 4 + 2] = q.a * Math.min(1, t / q.ent) * Math.min(1, (1 - t) * 2.2); dado[j * 4 + 3] = q.ad; rot[j] = q.gi ? q.ro + q.t * q.gi : q.f === 5 ? Math.atan2(q.vy, Math.hypot(q.vx, q.vz)) : 0; }
      aP.needsUpdate = aC.needsUpdate = aD.needsUpdate = aR.needsUpdate = true;
    },
    limpa() { for (const q of l) q.v = 0; pos.fill(-99); }
  };
})();
// clima de cada estação, sempre em volta da câmera
const Clima = {
  t: 0, falta: 0, jato: 0,
  passo(dt, x, z) {
    this.t += dt; this.falta += dt * (leve ? 7 : 15); const R = Math.random, T = J.tema, S = (...a) => Par.solta(...a), em = r => { const a = R() * TAU, d = 3 + R() * r; return [x + Math.sin(a) * d, z + Math.cos(a) * d]; };
    while (this.falta > 1) {
      this.falta--; const q = R(), [a, b] = em(17), m = J.meia;
      if (q < .1) { S(a, .5, b, .3, .02, .2, U.uFogC.value.clone().lerp(new THREE.Color(m ? '#a04a6a' : '#9ab8d8'), .45), { r: 2.2, r1: 4, v: 6, a: .07, ad: 0, ent: .4 }); continue; }
      if (m && q < .3) { S(a, .2 + R() * 2, b, 0, .5 + R(), 0, '#ff5a30', { r: .035, v: 3, on: .6 }); continue; }
      if (T === 'praca') q < .62 ? S(a, 3 + R() * 4, b, .7, -.7, .35, ['#c8642a', '#a03a2a', '#d99a3a', '#7a5a2a'][R() * 4 | 0], { f: 1, r: .1, v: 6, ad: 0, on: .9, gi: 2 + R() * 2 }) : S(a, .5 + R() * 2, b, 0, .05, 0, '#d8ff7a', { r: .05, v: 4, on: .7, ent: .4 });
      else if (T === 'espelhos') q < .6 ? S(a, R() * 4, b, 0, .12, 0, '#ffd98a', { r: .03, v: 5, on: .25, ent: .3 }) : S(a, .6 + R() * 3, b, 0, 0, 0, ['#fff', '#8af0ff', '#ffb0f0'][R() * 3 | 0], { f: 3, r: .16, v: .9, gi: 1 });
      else if (T === 'oficina') q < .55 ? S(a, .1, b, 0, .5 + R() * .5, 0, '#7affdc', { f: 2, r: .05 + R() * .07, v: 4, on: .3, a: .8 }) : S(a, 4 + R() * 2, b, 0, -1, 0, '#9affea', { f: 0, r: .035, v: 1.3, g: 9 });
      else if (T === 'circo') q < .7 ? S(a, 4 + R() * 3, b, .2, -.6, .1, ['#ff5a7a', '#ffc83a', '#4ad0c0', '#8a6aff', '#f6e2b8'][R() * 5 | 0], { f: 4, r: .06, v: 6, ad: 0, on: .6, gi: 5 }) : S(a, .3 + R() * 3, b, 0, .1, 0, '#ffb060', { r: .035, v: 4, on: .4 });
      else q < .5 ? S(a, R() * 4, b, .1, -.05, 0, '#c8f0e0', { r: .025, v: 5, on: .2, a: .7 }) : S(a, 4, b, 0, -.8, 0, ['#d95a8a', '#e8b02c', '#4aa8b0'][R() * 3 | 0], { f: 1, r: .05, v: 5, ad: 0, on: .8, gi: 3 });
    }
    // vapor nas oficinas e fábricas; faíscas nos geradores desligados
    this.jato -= dt; if (this.jato < 0) { this.jato = leve ? .5 : .22; if (T === 'oficina' || T === 'fabrica') { const n = Math.floor(this.t / 2.6), s = rng(n * 77 + 5), u = Math.round((x + (s() - .5) * 26) / 15) * 15 + 6.4, w = Math.round((z + (s() - .5) * 26) / 15) * 15 - 6.4; for (let i = 0; i < 3; i++) S(u, .2, w, (R() - .5) * .4, 2.2 + R(), (R() - .5) * .4, '#b8d8d8', { r: .2, r1: 1.1, v: 1.5, a: .2, ad: 0 }); } for (const c of J.coisas) if (c.t === 'ger' && !c.ok && R() < .3) { const d = Math.hypot(c.x - x, c.z - z); if (d < 26) { Par.nuvem(5, c.x, 1.7, c.z, 2.4, '#ffd070', { g: 8, v: .5, r: .035, sobe: 1 }); if (d < 9) Som.fx('chispa', .5, c.x, c.z); } } }
  },
  trem(dt, T, forca = 1) { if (!T || !T.visible) return; T.fum = (T.fum || 0) - dt * forca; if (T.fum < 0) { T.fum = leve ? .16 : .08; const x = T.position.x + 8.5, z = T.position.z; Par.solta(x, 3.7, z, -.4 - (T.v || 0) * .15, 1.6 + Math.random(), -.2, '#8d93ad', { r: .3, r1: 1.7, v: 2.4, a: .32, ad: 0, at: .5 }); if (Math.random() < .4) Par.solta(x, 3.7, z, 0, 2.5, 0, '#ffa040', { r: .05, v: 1, on: .8 }); if (Math.random() < .3) Par.solta(T.position.x + 5 + Math.random() * 4, .3, z - 1.3, -.2, .4, -1.2, '#c8d4e0', { r: .2, r1: .9, v: 1.2, a: .16, ad: 0 }); } }
};
