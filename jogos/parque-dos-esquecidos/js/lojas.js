// O que se compra e o que se escolhe no lobby: visuais, itens e os locais de cada modo de jogo
'use strict';
// visual muda só a cor de roupas e acessórios. m: 1 gira o matiz (c = ângulo, f = brilho), 2 tinge (c = cor, f = força)
const VISUAIS = {
  festival: { nome: 'Festival', desc: 'Roupas em cores trocadas, como numa noite de desfile.', preco: 30, m: 1, c: 2.2, f: 1.08, cor: 'conic-gradient(#e0453a,#f0b32c,#35b6a8,#a566d0,#e0453a)' },
  neve: { nome: 'Neve', desc: 'Tecidos claros, com um azul bem frio.', preco: 45, m: 2, c: '#cfe4ff', f: .86, cor: 'linear-gradient(135deg,#fff,#a8c8f0)' },
  sombra: { nome: 'Sombra', desc: 'Roxo escuro para combinar com a meia-noite.', preco: 60, m: 2, c: '#5a2fa8', f: .84, cor: 'linear-gradient(135deg,#8a5ae0,#1c0f3c)' },
  ouro: { nome: 'Ouro velho', desc: 'Dourado gasto, igual ao dos brinquedos do parque.', preco: 90, m: 2, c: '#e8a83a', f: .88, cor: 'linear-gradient(135deg,#ffe08a,#a86a1c)' }
};
const temVisual = (h, v) => v === '' || (dados.visuais[h] || []).includes(v);
const PRECO_ITEM = { mapa: 6, doce: 8, radio: 8, curativo: 10, antidoto: 10, pilha: 12, extintor: 14, relogio: 14, chave: 14, amuleto: 16 };
const PRECO_MOCHILA = [60, 120];
// Para liberar um modo futuro, troque breve por abre e marca
const LOCAIS = {
  exp: { nome: 'Expedição', x: 0, z: 1, ry: 0, d: 5.8, r: 3.2, desc: 'Viaje de trem, ligue os geradores e fuja antes da partida.', marca: () => dados.recorde ? 'Melhor: estação ' + dados.recorde : 'Comece por aqui' },
  noite: { nome: 'Sobreviva até o amanhecer', placa: 'Até o amanhecer', x: -19, z: 6, ry: 0, d: 3.8, r: 2.9, desc: 'Aguente da meia-noite às 6h com câmeras, portas e pouca energia.', marca: () => 'Noite ' + Noite.proxima() },
  porta: { nome: 'Porteiro da Bilheteria 13', placa: 'Bilheteria 13', x: 19, z: 6, ry: 0, d: 3.8, r: 2.9, desc: 'Confira cada visitante e barre quem estiver disfarçado.', marca: () => 'Turno ' + Porteiro.proximo() },
  aventura: { nome: 'Aventura', breve: 1, x: -31, z: 27, ry: Math.PI / 2, d: 2.2, r: 2.4, cor: PETR, desc: 'A história do parque em capítulos, com chefes e memórias perdidas.' },
  impostor: { nome: 'Impostor', breve: 1, x: -34, z: 8, ry: Math.PI / 2, d: 2.2, r: 2.4, cor: '#6a2f8a', desc: 'Um dos jogadores está disfarçado. O grupo precisa descobrir quem é.' },
  cacada: { nome: 'Caçada', breve: 1, x: 34, z: 8, ry: -Math.PI / 2, d: 2.2, r: 2.4, cor: VERM, desc: 'Um jogador controla o vilão e os outros tentam escapar.' },
  meia: { nome: 'Depois da Meia-Noite', breve: 1, x: -16, z: -16, ry: 0, d: 2.2, r: 2.4, cor: '#3a2470', desc: 'Todos jogam com as versões da meia-noite, com poderes novos e mais perigo.' },
  esconde: { nome: 'Esconde-esconde', breve: 1, x: 16, z: -16, ry: 0, d: 2.2, r: 2.4, cor: '#2a6a3a', desc: 'Um procura, os outros se escondem pelo cenário. Para brincar com amigos.' }
};
// os vilões em estátua, cada um perto de um lugar que combina com ele
const ESTATUAS = { ziper: [-8.5, 13, .5], bambo: [9.5, 14, -.5], tufo: [30, 20, -1.2], pix: [-24, 18, .9], volt: [-27, 40, 1.9], bolha: [27, 41, -1.9], brasa: [25, -4, -.4], pita: [-26, -4, .4] };
