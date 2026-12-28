// O cenário do lobby: uma praça aberta, sem muros, com um canto ambientado para cada modo, a loja e as estátuas dos vilões
'use strict';
// altura, frente e largura da placa; largura e frente do portal
const FACHADA = { aventura: [4.83, .61, 2.9], impostor: [3.91, .68, 2.7], cacada: [5.145, .32, 2.6, 2.9, -.5], meia: [3.1, 1.06, 2.3, 2.3, -.25], esconde: [3.365, 1.04, 2.3, 2.6, -.75] }, LUZ_FACHADA = { cacada: '#ff9a50', meia: '#b07aff', esconde: '#ffc070', aventura: '#ffd890', impostor: '#d88aff' };
Object.assign(Mapa.prototype, {
  letreiro(B, txt, y, z, w = 3.6, cor = VERM) {
    B.rb(cor, w + .55, .98, .14, .06, 0, y, z - .1); B.rb(OURO, w + .28, .8, .16, .05, 0, y, z - .09); for (let i = 0; i < 9; i++) { const x = (i - 4) * (w + .4) / 8.4; B.sph('#ffd27a', .055, .055, .055, x, y + .56, z, { luz: 1, s: 6 }); B.luz(x, y + .56, z + .05, i % 2 ? '#ffc060' : '#ff7a5a', 1.1); }
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * .1875), new THREE.MeshBasicMaterial({ map: placaTex(txt), toneMapped: false })), f = this.mundo(0, y, z + 5); m.position.copy(this.mundo(0, y, z + .02)); m.lookAt(f); this.raiz.add(m); (this.placas ||= []).push(m);
  },
  // letra sobre a placa que já vem no modelo
  letra(txt, y, z, w, cor = '#7a1c18', inclina = 0) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * .25), new THREE.MeshBasicMaterial({ map: letraTex(txt, cor), transparent: true, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2 })); m.position.copy(this.mundo(0, y, z)); m.lookAt(this.mundo(0, y + inclina * 5, z + 5)); this.raiz.add(m); (this.placas ||= []).push(m); },
  montarLobby() {
    this.areas = []; this.casa = null; const L = LOCAIS, em = (k, fn) => this.bloco(L[k].x, L[k].z, L[k].ry, fn), fixa = { value: 1 };
    // brinquedos grandes marcam a praça de longe
    this.bloco(0, 23, 0, this.carrossel); this.chunk.fixa = fixa; this.bloco(0, -30, 0, this.roda);
    this.bloco(0, 1, 0, this.lobCamarim); em('noite', this.lobVigia); em('porta', this.lobBilheteria); for (const k in L) if (L[k].cor) em(k, B => this.lobBreve(B, k, L[k]));
    this.bloco(27, 30, -Math.PI / 2, this.lobLoja); this.bloco(0, 47.8, 0, this.lobPalco);
    // ambientação em volta de cada lugar
    this.bloco(-40, -8, 0, this.bosque); this.bloco(-42, 38, 0, this.canteiro); this.bloco(42, -8, 0, this.xicaras); this.bloco(43, 41, 0, this.quiosque); this.bloco(-30, -28, 0, this.tenda); this.bloco(31, -28, 0, this.carrocas); this.bloco(43, 22, 0, this.premios); this.bloco(-44, 18, 0, this.arvore1); this.bloco(-13, 36, 0, this.lobDescanso); this.bloco(13, 36, 0, this.lobDescanso);
    for (const [x, z, s] of [[-9, -9, 1.2], [9, -9, 1.2], [-27, 15, 1.1], [44, 8, 1.2], [-46, 2, 1.3], [-22, 48, 1.1], [23, 49, 1.1], [-46, 49, 1.3], [48, 32, 1.1], [0, -14, 1.1]]) this.bloco(x, z, 0, B => { this.arvore(B, 0, 0, s); B.cyl('#6d6a78', 1.15, 1.25, .35, 0, .17, 0, { s: 14 }); this.sol(0, 0, 1.6, 1.6, .36); });
    for (const [x, z] of [[-6, 10], [6, 10], [-10, 26], [10, 26], [-24, 11], [24, 11], [-9, 43], [9, 43], [-28, 20], [-29, 2], [29, 2], [20, 36], [-20, 31], [-11, -14], [11, -14], [20, 24]]) this.bloco(x, z, 0, this.poste);
    this.bloco(0, 30, 0, B => { for (const k of [-1, 1]) { this.varal(B, 9 * k, 4.4, 13, 10 * k, 4.4, -4, 16, ['#ffe2a1', '#ff9446']); this.varal(B, 10 * k, 4.4, -4, 6 * k, 4.4, -20, 16, ['#ffe2a1', '#6ae0d0']); this.varal(B, 10 * k, 4.4, -4, 20 * k, 4.4, 6 * (k > 0 ? 1 : .2), 12, ['#ffe2a1', '#ff7a8a']); } });
    // objetos pintados só nas beiradas de cada canto, para o meio ficar livre
    const O = Pecas.o?.praca; if (O) [[-23, 3.6], [23.4, 3.8], [-39, 20, 1.57], [-37, 14, 1.57], [37, 2, -1.57], [32, 37, -1.57], [32, 25, -1.57], [-22, -17], [22, -17], [-6, -3], [6.4, -3], [-36, 33, 1.57], [-16, 46, 3.14], [16, 46, 3.14]].forEach(([x, z, ry = 0], i) => this.bloco(x, z, 0, B => { const o = O[i % O.length], R = Math.min(1.1, Math.max(.5, o.r)); B.objeto('praca', i % O.length, 0, 0, 0, ry); this.sol(0, 0, R * 1.5, R * 1.3, o.h); }));
    // enfeites da praça: avisos, chafariz, algodão-doce, setas, adivinhação, lixeira, flores e cabine de fotos
    if (Pecas.l) this.bloco(17, 27, 0, B => { if (!Pecas.l.m['carrinho-doces']) return B.enfeite(2, 0, 0, 0, -.9); B.push(0, 0, 0, -.9); B.pronto('carrinho-doces'); B.pop(); B.luz(0, 2, .6, '#ffd090', 1.6); this.sol(0, 0, 1.7, 1.7, 2); });
    for (const [i, x, z, ry] of [[0, -7.5, 40, 2.6], [3, 7.5, 40, -2.6], [1, -18, 23, .5], [4, 27, 12.5, -.8], [7, -28, 13, .9], [5, 22, 25.5, -1.2], [5, -8, 4, .4], [6, 9, 4.5, -.3], [6, -23, 32, 1.6]]) this.bloco(x, z, 0, B => { const o = Pecas.l.o[i], R = Math.min(1.1, Math.max(.5, o.r)); B.enfeite(i, 0, 0, 0, ry); this.sol(0, 0, R * 1.5, R * 1.3, o.h); });
    for (const k in POSTOS) { const o = lugar(k), [a, b] = POSTOS[k].p; this.bloco(o.x, o.z, o.ry, B => { if (o.d) { B.push(0, 0, o.d); this.lobCirculo(B, !o.breve); B.pop(); } this.sol(a, b, .7, .7, 1.7); }); }
    for (const k in ESTATUAS) this.bloco(ESTATUAS[k][0], ESTATUAS[k][1], 0, this.lobPedestal);
  },
  // círculo de entrada: aceso no que já abriu, apagado no que ainda está trancado
  lobCirculo(B, aberto) { B.cyl(aberto ? '#5a3f4a' : '#3c3a4a', 1.3, 1.36, .05, 0, .025, 0, { s: 32 }); B.tor(aberto ? OURO : '#7d798a', 1.32, .04, 0, .05, 0, { rx: Math.PI / 2, s: 36 }); if (aberto) for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; B.sph('#ffd27a', .045, .045, .045, Math.sin(a) * 1.38, .07, Math.cos(a) * 1.38, { luz: 1, s: 6 }); B.luz(Math.sin(a) * 1.4, .09, Math.cos(a) * 1.4, '#ffc060', .8); } },
  arvore1(B) { this.arvore(B, 0, 0, 1.2); this.arvore(B, 3, 4, .9); this.caixote(B, 3, -2, .9); B.rb('#d9902e', .7, .6, .7, .25, -2, .3, 2); },
  lobPedestal(B) { if (Pecas.l) { B.lugar('pedestal'); this.sol(0, 0, 2.5, 2.5, 3); this.lamp(0, 2.6, 2.2, '#9ac8ff', 5.5, .9); return; } B.cyl('#565262', 1.35, 1.5, .28, 0, .14, 0, { s: 10 }); B.cyl('#7d798a', 1.1, 1.2, .4, 0, .46, 0, { s: 10 }); B.cyl('#8f8b9c', 1.25, 1.2, .12, 0, .7, 0, { s: 10 }); for (let i = 0; i < 5; i++) { const a = i * 1.26; B.sph('#3f6a52', .22, .06, .16, Math.sin(a) * 1.3, .29, Math.cos(a) * 1.3, { s: 6 }); } this.sol(0, 0, 2.3, 2.3, 3); this.lamp(0, 2.6, 2.2, '#9ac8ff', 5.5, .9); },
  lobPalco(B) { B.cyl('#6a4a44', 1.7, 1.85, .16, 0, .08, 0, { s: 32 }); B.tor(OURO, 1.72, .045, 0, .16, 0, { rx: Math.PI / 2, s: 40 }); for (let i = 0; i < 20; i++) { const a = i / 20 * TAU; B.sph('#ffd27a', .05, .05, .05, Math.sin(a) * 1.78, .1, Math.cos(a) * 1.78, { luz: 1, s: 6 }); B.luz(Math.sin(a) * 1.8, .12, Math.cos(a) * 1.8, '#ffc060', .9); } this.sol(0, 0, 3, 3, .16); },
  // canto de descanso: bancos, mesa de piquenique e flores
  lobDescanso(B) {
    B.cyl('#6d6a78', 1.3, 1.4, .45, 0, .22, 0, { s: 16 }); for (let i = 0; i < 26; i++) { const a = i * 2.4, d = Math.sqrt(i / 26) * 1.1; B.sph(['#e0607a', '#f0b83a', '#8a6ae0', '#f6e2b8'][i % 4], .12, .1, .12, Math.sin(a) * d, .58 + (i % 3) * .06, Math.cos(a) * d, { s: 6 }); B.sph('#2f6a4a', .16, .08, .16, Math.sin(a) * d, .47, Math.cos(a) * d, { s: 6 }); } this.sol(0, 0, 2.5, 2.5, .5);
    for (const k of [-1, 1]) { B.push(0, 0, 2.7 * k, k > 0 ? Math.PI : 0); if (Pecas.m) B.modelo('banco', 0, 0, 0, 0, 1.1); else { B.box(PETR, 2.1, .1, .5, 0, .5, 0); B.box(PETR, 2.1, .5, .08, 0, .85, -.25); } this.sol(0, 0, 2.1, .7, .9); B.pop(); }
  },
  // tenda do parque com pórtico, tapete e malas de figurino: é a loja de visuais
  lobCamarim(B) {
    if (Pecas.l) { B.lugar('expedicao'); this.letra('Camarim', 3.28, 2.55, 2.3); this.sol(0, -.9, 6.6, 6.2, 5); for (const k of [-1, 1]) this.sol(2.6 * k, 2.8, 1.4, 1.2, 3); this.lamp(0, 3, 5.4, '#ffb860', 9, .8); return; }
    this.tenda(B); for (const k of [-1, 1]) { B.cyl(PETR, .15, .19, 3.7, 2.5 * k, 1.85, 4.6); B.sph(OURO, .24, .24, .24, 2.5 * k, 3.85, 4.6); this.sol(2.5 * k, 4.6, .4, .4, 3.6); B.tubo('#a8263a', [[2.5 * k, 1, 4.8], [2.7 * k, .55, 6], [2.5 * k, 1, 7.2]], .05); B.cyl('#c98a2a', .05, .07, 1, 2.5 * k, .5, 7.2); B.sph(OURO, .09, .09, .09, 2.5 * k, 1.05, 7.2); }
    this.letreiro(B, 'Camarim', 3.5, 4.7, 4.2); B.box('#8a2036', 2.2, .03, 5, 0, .03, 6.2); for (const k of [-1, 1]) B.box(OURO, .1, .035, 5, 1.05 * k, .035, 6.2);
    B.push(3.9, 0, 5); for (const [x, y, w, h, c] of [[0, .3, 1, .6, '#8a4a2a'], [.1, .78, .75, .36, PETR]]) { B.rb(c, w, h, .55, .06, x, y, 0); B.box(OURO, .07, h * 1.02, .57, x - w * .3, y, 0); B.box(OURO, .07, h * 1.02, .57, x + w * .3, y, 0); } this.sol(0, 0, 1.1, .7, .95); B.pop(); this.lamp(0, 3, 6, '#ffb860', 9, 1.2);
  },
  // sala de segurança com janelão, telas acesas, antena e holofote
  lobVigia(B) {
    if (Pecas.l) { B.lugar('vigia'); this.letra('Até o amanhecer', 3.13, 2.12, 2.6, undefined, .1); for (const [i, c] of ['#4affc8', '#6ae0ff', '#ffc86a'].entries()) B.luz(1.31 * (i - 1), 1.72, 1.5, c, 2); this.sol(0, 0, 5.4, 3.6, 3.6); this.lamp(0, 2.6, 3.4, '#8affe0', 8, .7); return; }
    B.rb('#24454c', 5.4, .3, 4, .06, 0, .15, 0); B.rb(PETR, 5, 2.7, .2, .04, 0, 1.6, -1.7); for (const k of [-1, 1]) { B.rb(PETR, .2, 2.7, 3.5, .04, 2.4 * k, 1.6, 0); B.rb(PETR, 1.1, 2.7, .2, .04, 1.95 * k, 1.6, 1.7); B.box('#ffd27a', .5, .9, .06, 1.95 * k, 1.8, 1.79, { luz: 1 }); B.box(OURO, .56, .06, .08, 1.95 * k, 1.8, 1.8); } B.rb(VERM, 5.7, .3, 4.3, .08, 0, 3.05, 0);
    for (let i = 0; i < 11; i++) B.box(i % 2 ? CREM : VERM, .26, .9, .14, -1.3 + i * .26, .75, 1.7); B.box(OUROE, 3, .1, .5, 0, 1.24, 1.75); // balcão com as telas viradas para a praça
    for (const k of [-1, 0, 1]) { B.rb('#1a2230', .9, .74, .34, .05, k * .96, 1.72, 1.1); B.box(['#4affc8', '#6ae0ff', '#ffc86a'][k + 1], .76, .58, .03, k * .96, 1.72, 1.28, { luz: 1 }); B.luz(k * .96, 1.72, 1.5, ['#4affc8', '#6ae0ff', '#ffc86a'][k + 1], 2); } B.box('#0d2430', 4.4, 1, .05, 0, 2.3, -1.5);
    B.cyl(FERRO, .05, .07, 2, -1.7, 4.1, -.8); for (let i = 0; i < 3; i++) B.box('#9aa4b8', 1.1 - i * .25, .04, .04, -1.7, 4.3 + i * .3, -.8); B.push(1.6, 3.5, .8, -.4, .3); B.cyl(FERRO, .3, .22, .6, 0, 0, 0, { rx: 1.57 }); B.cyl('#fff2c0', .26, .26, .05, 0, 0, .32, { rx: 1.57, luz: 1 }); B.pop(); B.luz(1.5, 3.4, 1.3, '#fff2c0', 3);
    this.letreiro(B, 'Até o amanhecer', 3.72, 2.1, 4.1, PETR); this.sol(0, 0, 5.4, 4, 3); this.lamp(0, 2.6, 3.4, '#8affe0', 8, 1.2); this.caixote(B, 3.6, 1.2, .9); B.cyl('#e8702a', .06, .3, .7, -3.4, .35, 1.6); B.cyl(CREM, .17, .22, .16, -3.4, .4, 1.6); this.sol(-3.4, 1.6, .5, .5, .7);
  },
  lobBilheteria(B) {
    if (Pecas.l) { B.lugar('bilheteria'); this.letra('Bilheteria 13', 3.11, 2, 2.25, undefined, .08); this.sol(0, -.7, 4.6, 4.2, 3.6); this.lamp(0, 2.6, 3.4, '#ffb060', 8, .75); return; }
    B.cyl('#5a3a44', 2.7, 2.85, .25, 0, .12, 0, { s: 8 }); B.listra(VERM, CREM, 2, 2, 1.2, 0, .85, 0, 20); B.cyl(OUROE, 2.2, 2.2, .1, 0, 1.48, 0, { s: 20 }); B.cyl('#2c1a2c', 1.2, 1.2, 1.7, 0, 2.2, 0, { s: 12 }); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + .52; B.cyl(OURO, .07, .07, 1.7, Math.sin(a) * 1.9, 2.3, Math.cos(a) * 1.9, { s: 6 }); }
    B.listra(VERM, CREM, .2, 2.7, 1.4, 0, 3.85, 0, 20); for (let i = 0; i < 20; i++) { const a = (i + .5) / 20 * TAU; B.sph('#ffd27a', .06, .06, .06, Math.sin(a) * 2.7, 3.15, Math.cos(a) * 2.7, { luz: 1, s: 6 }); B.luz(Math.sin(a) * 2.7, 3.15, Math.cos(a) * 2.7, i % 2 ? '#ffc060' : '#ff6a5a', 1.2); } B.star(OURO, .5, 0, 4.8, 0);
    B.rb('#fff0c0', 1.7, 1, .06, .03, 0, 2.2, 1.24, { luz: 1 }); B.luz(0, 2.2, 1.6, '#ffe0a0', 2.4); for (const k of [-1, 1]) { B.cyl('#c98a2a', .05, .07, 1, 2.2 * k, .5, 3); B.cyl('#c98a2a', .05, .07, 1, 2.2 * k, .5, 4.8); for (const z of [3, 4.8]) B.sph(OURO, .09, .09, .09, 2.2 * k, 1.05, z); B.tubo('#a8263a', [[2.2 * k, .95, 3], [2.2 * k, .55, 3.9], [2.2 * k, .95, 4.8]], .05); }
    for (let i = 0; i < 8; i++) B.rb(i % 2 ? CREM : '#e8b45a', .22, .12, .02, .01, Math.sin(i * 2.1) * 1.6, .3 + (i % 3) * .01, 2.9 + (i % 4) * .5, { rx: 1.57, rz: i });
    this.letreiro(B, 'Bilheteria 13', 3.35, 2.8, 3.8); this.sol(0, 0, 4.4, 4.4, 3); this.lamp(0, 2.6, 4, '#ffb060', 8, 1.2);
  },
  // duas barracas em L: pelúcias, cabides e a mochila à venda
  lobLoja(B) {
    if (Pecas.l) { B.lugar('loja'); this.letra('Loja do parque', 3.73, 2.08, 2.7, '#ffe2a0', .08); this.sol(0, 0, 7.6, 3.4, 3.4); this.lamp(0, 2.8, 3, '#ffc070', 9, .85); return; }
    this.barraca(B, 0, 0, 0, VERM); this.letreiro(B, 'Loja do parque', 3.9, 1.75, 4.2, '#6a3a80'); const roupa = (x, c) => { B.push(x, 0, 2.2); B.cyl(FERRO, .05, .2, 1.2, 0, .6, 0); B.sph(c, .3, .42, .2, 0, 1.45, 0); for (const k of [-1, 1]) B.sph(c, .1, .3, .11, .32 * k, 1.42, 0, { rz: .35 * k }); B.sph(CREM, .16, .18, .16, 0, 2.02, 0); B.cyl(c, .2, .22, .1, 0, 2.18, 0); B.cyl(c, .13, .16, .18, 0, 2.3, 0); this.sol(0, 0, .6, .5, 2.2); B.pop(); };
    roupa(-3.5, '#a87ae0'); roupa(-4.6, '#e8b02c'); roupa(3.5, '#cfe4ff'); this.caixote(B, 4.8, 1.8, 1); B.rb('#b8602a', .6, .7, .4, .15, 4.8, 1.35, 1.8); B.rb('#8a4a2a', .44, .26, .16, .06, 4.8, 1.22, 2.05); B.tor(OURO, .1, .025, 4.8, 1.75, 1.8);
    for (let i = 0; i < 6; i++) { const x = -5.4 + (i % 3) * .3, y = 3 + i * .22; B.sph(['#e0453a', '#f0b32c', '#35b6a8', '#a566d0', '#e86aa0', '#5ac8ff'][i], .26, .32, .26, x, y, .9 + (i % 2) * .3, { s: 10 }); B.tubo('#d8c8a0', [[x, y - .3, .9 + (i % 2) * .3], [-5.1, .5, 1]], .008, { s: 3 }); } B.cyl(FERRO, .16, .2, .5, -5.1, .25, 1); this.sol(-5.1, 1, .5, .5, .6); this.lamp(0, 2.8, 3, '#ffc070', 9, 1.4);
  },
  // porta de cada modo: com correntes e cadeado enquanto não abre, com as folhas abertas e um portal quando já dá para jogar
  lobBreve(B, k, o) {
    if (Pecas.l?.m['e-' + k]) { // entrada temática: fachada própria, com corrente e cadeado enquanto não abre
      const [y, z, w, fx, fz] = FACHADA[k]; B.pronto('e-' + k, null, undefined, o.breve ? 0 : -1.75); this.letra(o.nome, y, z, w, '#ffe9b4'); if (o.breve) B.pronto('e-corrente', null, [0, .35, .5]); else if (fx) this.portal(o.cor, fx, fz);
      this.sol(0, -.2, 6.6, 1.9, 5); this.lamp(0, 2.4, 3, o.breve ? '#a8b8ff' : LUZ_FACHADA[k], 9, o.breve ? 1 : 1.5); return;
    }
    if (Pecas.l) { B.lugar('porta', new THREE.Color(o.cor).lerp(new THREE.Color('#fff'), .45), n => /^Porta/.test(n), !o.breve); if (!o.breve) { this.portal(o.cor); this.lamp(0, 2, 2.2, o.cor, 9, 2); } this.letra(o.nome, 3.98, .72, 2.6); this.motivo(B, k, o.cor); this.sol(0, 0, 4.9, 1.3, 4); if (o.breve) this.lamp(0, 2.6, 2.4, '#a8b8ff', 6, .9); return; }
    const c = o.cor; B.rb('#4a4658', 5, .22, 2.4, .05, 0, .11, 0); for (const q of [-1, 1]) { B.rb('#5c586c', .7, 3.1, .8, .07, 2.05 * q, 1.7, 0); B.rb('#7d798a', .9, .22, 1, .05, 2.05 * q, 3.3, 0); B.sph(c, .3, .3, .3, 2.05 * q, 3.62, 0); } B.rb('#2a2436', 3.5, 2.9, .3, .05, 0, 1.6, -.15);
    for (let i = 0; i < 8; i++) B.box(i % 2 ? c : '#2c2838', .42, 2.7, .12, -1.5 + i * .43, 1.55, .04); this.letreiro(B, o.nome, 4.05, .4, 4.1, '#3a3450'); this.motivo(B, k, c);
    for (const q of [-1, 1]) { const n = 13; for (let i = 0; i < n; i++) { const t = i / (n - 1); B.tor('#9a9fb0', .12, .035, lerp(-1.6, 1.6, t), lerp(q > 0 ? .5 : 2.6, q > 0 ? 2.6 : .5, t), .3 + .06 * Math.sin(t * Math.PI), { rz: q * .58 + (i % 2 ? 0 : 1.57), ry: i % 2 ? .9 : 0, s: 10 }); } }
    B.rb('#d9a032', .74, .62, .24, .07, 0, 1.4, .48); B.tor('#b8bcc8', .22, .055, 0, 1.75, .48, { a: Math.PI }); B.cyl('#241808', .08, .08, .06, 0, 1.45, .61, { rx: 1.57 }); B.box('#241808', .06, .18, .06, 0, 1.32, .61);
    B.push(0, 2.62, .5, 0, 0, -.06); B.rb(CREM, 2.5, .58, .07, .03, 0, 0, 0); const m = new THREE.Mesh(new THREE.PlaneGeometry(2.4, .45), new THREE.MeshBasicMaterial({ map: placaTex('Em breve'), toneMapped: false })); m.position.copy(this.mundo(0, 0, .05)); m.lookAt(this.mundo(0, 0, 5)); this.raiz.add(m); (this.placas ||= []).push(m); B.pop(); this.sol(0, 0, 4.9, 1.4, 4); this.lamp(0, 2.6, 2.4, '#a8b8ff', 6, .9);
  },
  portal(cor, w = 3, z = -.05) {
    const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = c.height = 256; const g = x.createRadialGradient(128, 128, 6, 128, 128, 180); g.addColorStop(0, '#fff'); g.addColorStop(.16, '#e6c8ff'); g.addColorStop(.42, cor); g.addColorStop(1, '#0c0618'); x.fillStyle = g; x.fillRect(0, 0, 256, 256);
    x.lineCap = 'round'; for (let i = 0; i < 46; i++) { const a = i * 2.4, r = 24 + i * 3; x.strokeStyle = `rgba(255,235,255,${.42 - i * .007})`; x.lineWidth = 2 + (i % 3); x.beginPath(); x.arc(128, 128, r, a, a + .7); x.stroke(); }
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 3.15), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), toneMapped: false })); m.material.map.colorSpace = THREE.SRGBColorSpace; m.position.copy(this.mundo(0, 1.72, z)); m.lookAt(this.mundo(0, 1.72, 5)); this.raiz.add(m); (this.placas ||= []).push(m);
  },
  // um objeto ao lado de cada porta já conta do que se trata
  motivo(B, k, c) {
    B.push(3.7, 0, .6);
    if (k === 'aventura') { B.cyl(MADE, .5, .6, .9, 0, .45, 0); for (const q of [-1, 1]) { B.box(CREM, .75, .08, 1, .38 * q, 1.05, 0, { rz: .22 * q }); B.box('#8a3a2a', .8, .05, 1.08, .4 * q, 1, 0, { rz: .22 * q }); } B.star(OURO, .22, .38, 1.17, 0, { rx: -1.4 }); B.luz(0, 1.5, 0, '#ffe0a0', 2); }
    if (k === 'impostor') { B.cyl('#565262', .5, .6, 1, 0, .5, 0); B.sph(CREM, .5, .62, .2, 0, 1.75, 0, { s: 24 }); B.sph(c, .5, .62, .2, .03, 1.75, -.08, { s: 24 }); for (const q of [-1, 1]) B.sph('#1a1020', .11, .07, .06, .18 * q, 1.85, .18, { rz: .4 * q }); B.tubo('#1a1020', [[-.2, 1.5, .19], [0, 1.4, .21], [.2, 1.52, .19]], .025); }
    if (k === 'cacada') { B.cyl(MAD, .09, .11, 1.3, 0, .65, 0); for (let i = 0; i < 4; i++) B.cyl(i % 2 ? CREM : VERM, .75 - i * .18, .75 - i * .18, .1 + i * .03, 0, 1.8, 0, { rx: 1.57, s: 22 }); B.cyl(MAD, .025, .025, .9, .1, 1.86, .42, { rx: 1.4 }); B.put(G.cyl(0, 1, 4), OURO, .1, 1.94, .86, { rx: 1.4 }, [.1, .16, .1]); }
    if (k === 'meia') { B.cyl('#565262', .5, .6, 1, 0, .5, 0); B.tor('#c88aff', .55, .13, 0, 1.75, 0, { a: 4, rz: 2.7, luz: 1 }); B.luz(0, 1.75, .2, '#b06aff', 3); B.star('#ffe08a', .16, .15, 1.8, 0, { luz: 1 }); }
    if (k === 'esconde') { this.caixote(B, 0, 0, 1.2); B.rb('#c98a4a', 1.3, .1, 1.3, .03, 0, 1.42, -.1, { rx: -.25 }); for (const q of [-1, 1]) { B.sph('#fff6d0', .09, .12, .05, .17 * q, 1.28, .5, { luz: 1 }); B.sph('#1a1020', .04, .06, .04, .17 * q, 1.28, .54); } }
    B.pop(); if (k !== 'esconde') this.sol(3.7, .6, 1, 1, 1.6);
  }
});
