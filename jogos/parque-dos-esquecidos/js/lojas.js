// O que se compra e o que se escolhe no lobby: visuais, itens e os locais de cada modo de jogo
'use strict';
// visuais que mudam só a cor de roupas e acessórios, iguais para todos. m: 1 gira o matiz (c = ângulo, f = brilho), 2 tinge (c = cor, f = força)
const VISUAIS = {
  festival: { nome: 'Festival', desc: 'Roupas em cores trocadas, como numa noite de desfile.', preco: 30, m: 1, c: 2.2, f: 1.08, cor: 'conic-gradient(#e0453a,#f0b32c,#35b6a8,#a566d0,#e0453a)' },
  neve: { nome: 'Neve', desc: 'Tecidos claros, com um azul bem frio.', preco: 45, m: 2, c: '#cfe4ff', f: .86, cor: 'linear-gradient(135deg,#fff,#a8c8f0)' },
  sombra: { nome: 'Sombra', desc: 'Roxo escuro para combinar com a meia-noite.', preco: 60, m: 2, c: '#5a2fa8', f: .84, cor: 'linear-gradient(135deg,#8a5ae0,#1c0f3c)' },
  ouro: { nome: 'Ouro velho', desc: 'Dourado gasto, igual ao dos brinquedos do parque.', preco: 90, m: 2, c: '#e8a83a', f: .88, cor: 'linear-gradient(135deg,#ffe08a,#a86a1c)' }
};
// roupas modeladas em 3D, uma lista por herói. Para pôr outra: salve o corpo em img/bonecos/<herói>-<id>.bin, a foto em img/visuais/<herói>-<id>.webp e acrescente uma linha
const ROUPAS = {
  kika: [{ id: 'estrela', nome: 'Estrela do palco', desc: 'Jaqueta de lantejoulas, ombreiras douradas e botas prateadas.', preco: 120 }],
  nox: [{ id: 'cartola', nome: 'Relojoeiro', desc: 'Casaca com arabescos, colete de engrenagens e uma cartola pequena.', preco: 120 }],
  luna: [{ id: 'inverno', nome: 'Viajante do inverno', desc: 'Casaco forrado, luvas e mochila com cobertor enrolado.', preco: 120 }],
  iris: [{ id: 'detetive', nome: 'Detetive', desc: 'Sobretudo xadrez, bloquinho de pistas e lanterna nas costas.', preco: 120 }],
  nevoa: [{ id: 'bailarina', nome: 'Bailarina', desc: 'Vestido de babados e um chapéu que já foi sombrinha.', preco: 120 }],
  eco: [{ id: 'locutor', nome: 'Locutor', desc: 'Paletó laranja, calça xadrez e um rádio com microfone.', preco: 150 }],
  mel: [{ id: 'capita', nome: 'Capitã', desc: 'Casaco de marinha, quepe com âncora e boia listrada.', preco: 150 }],
  zaza: [{ id: 'festa', nome: 'Noite de festa', desc: 'Quimono com ondas douradas, tamancos e um laço enorme.', preco: 150 }],
  teo: [{ id: 'pirata', nome: 'Pirata', desc: 'Chapéu de três pontas, colete bordado e um saquinho de moedas.', preco: 150 }],
  pingo: [{ id: 'mergulho', nome: 'Mergulho', desc: 'Capacete de latão, macacão azul e botas pesadas.', preco: 150 }]
};
const visuaisDe = h => [...(ROUPAS[h] || []).map(r => [r.id, r]), ...Object.entries(VISUAIS)];
const visual = (h, v) => (ROUPAS[h] || []).find(r => r.id === v) || VISUAIS[v] || null;
const corpoCom = (h, v) => (ROUPAS[h] || []).some(r => r.id === v) ? h + '-' + v : h;
const corpo = h => corpoCom(h, dados.visual[h]); // o corpo que o herói está usando
const temVisual = (h, v) => v === '' || (dados.visuais[h] || []).includes(v);
const PRECO_ITEM = { mapa: 6, doce: 8, radio: 8, curativo: 10, antidoto: 10, pilha: 12, extintor: 14, relogio: 14, chave: 14, amuleto: 16 };
const PRECO_MOCHILA = [60, 120];
// Para liberar um modo futuro, troque breve por abre e marca
const LOCAIS = {
  exp: { nome: 'Expedição', x: 0, z: 47.8, ry: Math.PI, d: 0, r: 2.1, desc: 'Embarque no trem, ligue os geradores e fuja antes da partida.', marca: () => dados.recorde ? 'Melhor: estação ' + dados.recorde : 'Comece por aqui' },
  noite: { nome: 'Sobreviva até o amanhecer', placa: 'Até o amanhecer', x: -19, z: 6, ry: 0, d: 3.8, r: 2.9, desc: 'Aguente da meia-noite às 6h com câmeras, portas e pouca energia.', marca: () => 'Noite ' + Noite.proxima() },
  porta: { nome: 'Porteiro da Bilheteria 13', placa: 'Bilheteria 13', x: 19, z: 6, ry: 0, d: 3.8, r: 2.9, desc: 'Confira cada visitante e barre quem estiver disfarçado.', marca: () => 'Turno ' + Porteiro.proximo() },
  aventura: { nome: 'Aventura', breve: 1, x: -31, z: 27, ry: Math.PI / 2, d: 2.2, r: 2.4, cor: PETR, desc: 'A história do parque em capítulos, com chefes e memórias perdidas.' },
  impostor: { nome: 'Impostor', breve: 1, x: -34, z: 8, ry: Math.PI / 2, d: 2.2, r: 2.4, cor: '#6a2f8a', desc: 'Um dos jogadores está disfarçado. O grupo precisa descobrir quem é.' },
  cacada: { nome: 'Caçada', breve: 1, x: 34, z: 8, ry: -Math.PI / 2, d: 2.2, r: 2.4, cor: VERM, desc: 'Um jogador controla o vilão e os outros tentam escapar.' },
  meia: { nome: 'Depois da Meia-Noite', breve: 1, x: -16, z: -16, ry: 0, d: 2.2, r: 2.4, cor: '#3a2470', desc: 'Todos jogam com as versões da meia-noite, com poderes novos e mais perigo.' },
  esconde: { nome: 'Esconde-esconde', breve: 1, x: 16, z: -16, ry: 0, d: 2.2, r: 2.4, cor: '#2a6a3a', desc: 'Um procura, os outros se escondem pelo cenário. Para brincar com amigos.' }
};
// as duas lojas também têm círculo e atendente: a do parque cobra ingressos e o Camarim, na tenda, cobra estrelas
const EXTRAS = { loja: { x: 27, z: 30, ry: -Math.PI / 2, d: 2.9, r: 2.6 }, camarim: { x: 0, z: 1, ry: 0, d: 5.8, r: 3.2 } };
const lugar = k => LOCAIS[k] || EXTRAS[k];
// quem atende cada lugar: herói, posição em volta do lugar (lado, frente) e falas
const POSTOS = {
  camarim: { h: 'kika', p: [-3.6, 5.6], f: ['Bem-vindo ao Camarim! Aqui a roupa se paga com estrelas.', 'Complete as missões do dia para ganhar estrelas.'] },
  exp: { h: 'teo', p: [2.5, .9], f: ['Suba no círculo e embarque! O trem para em todas as estações do parque.', 'Ligue os geradores e volte para o trem antes que ele parta!', 'Leve itens na mochila. A viagem fica mais difícil a cada estação.'] },
  noite: { h: 'nox', p: [2.5, 3.5], f: ['Arrumei as câmeras. A energia é pouca, então não deixe tudo ligado.', 'Se a noite chegar às 6h, você venceu. Fique perto das portas.'] },
  porta: { h: 'iris', p: [3.2, 3.6], f: ['Observe bem cada visitante. Sempre há um detalhe que não combina.', 'Confira a prancheta antes de abrir. Tem gente disfarçada na fila.'] },
  loja: { h: 'mel', p: [-2.1, 2.7], f: ['Amigo novo, item novo, mochila maior! O que vai ser hoje?', 'Aqui eu recebo ingressos. As roupas ficam no Camarim, na tenda.'] },
  aventura: { h: 'luna', p: [-2, 2.3], f: ['Estou desenhando o mapa desta história. Volte em breve!'] },
  impostor: { h: 'nevoa', p: [-2, 2.3], f: ['Um de nós não é quem parece... mas esta porta ainda não abriu.'] },
  cacada: { h: 'zaza', p: [-2, 2.3], f: ['Aqui o vilão vai ser um jogador! Já estou treinando a corrida.'] },
  meia: { h: 'eco', p: [-2, 2.3], f: ['Shhh... ouço a meia-noite atrás desta porta. Ainda não é hora.'] },
  esconde: { h: 'pingo', p: [-2, 2.3], f: ['Um, dois, três... Ops, este lugar ainda está fechado!'] }
};
// os vilões em estátua, cada um perto de um lugar que combina com ele
const ESTATUAS = { ziper: [-8.5, 13, .5], bambo: [9.5, 14, -.5], tufo: [30, 20, -1.2], pix: [-24, 18, .9], volt: [-27, 40, 1.9], bolha: [27, 41, -1.9], brasa: [25, -4, -.4], pita: [-26, -4, .4] };
