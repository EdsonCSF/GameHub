// Pinturas do jogo em arquivos separados: cada estação só baixa o que usa
'use strict';
const _pin = {}, V_ARTE = '?v=1';
function pintura(nome, o = {}) { // guarda a textura; o.repete: 1 ladrilho, 2 espelhado
  if (_pin[nome]) return _pin[nome]; let pronta; const espera = new Promise(ok => pronta = ok), t = _pin[nome] = new THREE.TextureLoader().load('img/' + nome + '.webp' + V_ARTE, pronta, undefined, pronta);
  if (o.repete) t.wrapS = t.wrapT = o.repete === 2 ? THREE.MirroredRepeatWrapping : THREE.RepeatWrapping; if (o.srgb) t.colorSpace = THREE.SRGBColorSpace; if (o.vira === false) t.flipY = false; t.anisotropy = o.nitidez || 2; t.espera = espera; return t;
}
const PIN = {
  chao: T => pintura('tex/chao-' + T, { repete: 1, nitidez: 6 }), parede: T => pintura('tex/parede-' + T, { repete: 1, nitidez: 4 }), ceu: T => { const t = pintura('tex/ceu-' + T, { repete: 1 }); t.wrapT = THREE.ClampToEdgeWrapping; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; return t; },
  objetos: T => pintura('tex/objetos-' + T, { vira: false, nitidez: 4 }), cartazes: () => pintura('tex/cartazes', { nitidez: 4 }), lobby: () => pintura('tex/lobby', { vira: false, nitidez: 4 }), enfeites: () => pintura('tex/objetos-lobby', { vira: false, nitidez: 4 }), icone: n => pintura('itens/' + n, { srgb: 1 }),
  // tudo o que a estação precisa antes de aparecer
  estacao: T => Promise.all([PIN.chao(T), PIN.parede(T), PIN.ceu(T), PIN.objetos(T), PIN.cartazes()].map(t => t.espera))
};
const ESC_CHAO = { praca: 6, espelhos: 8, oficina: 7, circo: 5, fabrica: 8.5 }, ESC_PAREDE = { praca: 3.2, espelhos: 3.1, oficina: 4, circo: 3.6, fabrica: 4.5 };
