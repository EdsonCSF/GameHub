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
  kika: [{ id: 'estrela', nome: 'Estrela do palco', desc: 'Jaqueta de lantejoulas, ombreiras douradas e botas prateadas.', preco: 120 },
    { id: 'arraial', nome: 'Babados de Fita', desc: 'Vestido junino de babados, fitas nas marias-chiquinhas e botas de fivela.', preco: 110 },
    { id: 'serie', nome: 'Órbita Cassete', desc: 'Traje espacial com painel no peito e foguetes nas costas.', preco: 240 }],
  nox: [{ id: 'cartola', nome: 'Relojoeiro', desc: 'Casaca com arabescos, colete de engrenagens e uma cartola pequena.', preco: 120 },
    { id: 'arraial', nome: 'Luz da Fogueira', desc: 'Camisa xadrez, colete de couro e calça com remendos.', preco: 90 },
    { id: 'serie', nome: 'Cavaleiro da Lanterna', desc: 'Armadura prateada, capa vermelha e a lanterna sempre acesa.', preco: 210 }],
  luna: [{ id: 'inverno', nome: 'Viajante do inverno', desc: 'Casaco forrado, luvas e mochila com cobertor enrolado.', preco: 120 },
    { id: 'arraial', nome: 'Quadrilha das Estrelas', desc: 'Roupa de quadrilha para dançar debaixo das estrelas.', preco: 110 },
    { id: 'serie', nome: 'Maga das Constelações', desc: 'Traje de maga bordado com constelações.', preco: 250 }],
  iris: [{ id: 'detetive', nome: 'Detetive', desc: 'Sobretudo xadrez, bloquinho de pistas e lanterna nas costas.', preco: 120 },
    { id: 'arraial', nome: 'Sanfoneira da Serra', desc: 'Roupa de festa da serra, pronta para puxar a sanfona.', preco: 120 },
    { id: 'serie', nome: 'Correio Aéreo', desc: 'Uniforme de quem entrega cartas voando.', preco: 180 }],
  nevoa: [{ id: 'bailarina', nome: 'Bailarina', desc: 'Vestido de babados e um chapéu que já foi sombrinha.', preco: 120 },
    { id: 'arraial', nome: 'Noiva do Luar', desc: 'Vestido de noiva caipira, véu e coroa de girassóis.', preco: 120 },
    { id: 'serie', nome: 'Rainha do Gelo', desc: 'Coroa de cristais e um vestido de pétalas congeladas.', preco: 250 }],
  eco: [{ id: 'locutor', nome: 'Locutor', desc: 'Paletó laranja, calça xadrez e um rádio com microfone.', preco: 150 },
    { id: 'arraial', nome: 'Triângulo do Forró', desc: 'Roupa de forrozeiro para marcar o ritmo do arraial.', preco: 100 },
    { id: 'serie', nome: 'Raio Ultrassônico', desc: 'Traje de herói movido a som.', preco: 190 }],
  mel: [{ id: 'capita', nome: 'Capitã', desc: 'Casaco de marinha, quepe com âncora e boia listrada.', preco: 150 },
    { id: 'arraial', nome: 'Rainha do Milho', desc: 'Chapéu de palha, avental e um cesto cheio de espigas.', preco: 110 },
    { id: 'serie', nome: 'Chef de Cobre', desc: 'Chapéu de chef, avental vermelho e uma panela de cobre.', preco: 150 }],
  zaza: [{ id: 'festa', nome: 'Noite de festa', desc: 'Quimono com ondas douradas, tamancos e um laço enorme.', preco: 150 },
    { id: 'arraial', nome: 'Festa de Papel', desc: 'Vestido de bandeirinhas de papel e um laço nas costas.', preco: 100 },
    { id: 'serie', nome: 'Fada de Origami', desc: 'Asas dobradas, saia de pétalas e coroa de flores.', preco: 210 }],
  teo: [{ id: 'pirata', nome: 'Pirata', desc: 'Chapéu de três pontas, colete bordado e um saquinho de moedas.', preco: 150 },
    { id: 'arraial', nome: 'Amendoim Torrado', desc: 'Colete remendado, chapéu de palha e um saquinho de amendoim.', preco: 90 },
    { id: 'serie', nome: 'Ninja do Pergaminho', desc: 'Traje azul, faixa vermelha e um pergaminho nas costas.', preco: 180 }],
  pingo: [{ id: 'mergulho', nome: 'Mergulho', desc: 'Capacete de latão, macacão azul e botas pesadas.', preco: 150 },
    { id: 'arraial', nome: 'Pescaria de São João', desc: 'Jardineira, galochas amarelas e vara de pescar.', preco: 110 },
    { id: 'serie', nome: 'Robô de Sucata', desc: 'Peças de sucata, luzes no peito e uma hélice no capacete.', preco: 230 }],
  lucky: [{ id: 'magica', nome: 'Mestra das Mágicas', desc: 'Cartola com estrela, casaca bordada e cartas presas no cinto.', preco: 180 },
    { id: 'arraial', nome: 'Trevo da Sorte', desc: 'Chapéu de palha com trevo, mangas xadrez e saia de renda com bandeirinhas.', preco: 120 },
    { id: 'serie', nome: 'Aviadora do Parque', desc: 'Boina listrada, óculos de voo e dois motorzinhos com hélices que giram.', preco: 250 }],
  bolota: [{ id: 'confeiteira', nome: 'Confeiteira', desc: 'Vestido listrado, avental com bolsos e um rolo de massa nas costas.', preco: 150 },
    { id: 'arraial', nome: 'Boneca de Retalhos', desc: 'Vestido remendado, avental xadrez e chapéu de palha com girassol.', preco: 120 },
    { id: 'serie', nome: 'Exploradora da Neve', desc: 'Gorro de pompom, cachecol de tricô e mochila com manta enrolada.', preco: 230 }]
};
const visuaisDe = h => [...(ROUPAS[h] || []).map(r => [r.id, r]), ...Object.entries(VISUAIS)];
const visual = (h, v) => (ROUPAS[h] || []).find(r => r.id === v) || VISUAIS[v] || null;
const corpoCom = (h, v) => (ROUPAS[h] || []).some(r => r.id === v) ? h + '-' + v : h;
const corpo = h => corpoCom(h, dados.visual[h]); // o corpo que o herói está usando
const temVisual = (h, v) => v === '' || (dados.visuais[h] || []).includes(v);
const PRECO_ITEM = { mapa: 6, doce: 8, radio: 8, curativo: 10, antidoto: 10, pilha: 12, extintor: 14, relogio: 14, chave: 14, amuleto: 16 };
const PRECO_MOCHILA = [60, 120];
// Para liberar um modo futuro, troque breve por marca
const LOCAIS = {
  exp: { nome: 'Expedição', x: 0, z: 47.8, ry: Math.PI, d: 0, r: 2.1, desc: 'Embarque no trem, ligue os geradores e fuja antes da partida.', marca: () => dados.recorde ? 'Melhor: estação ' + dados.recorde : 'Comece por aqui' },
  noite: { nome: 'Sobreviva até o amanhecer', placa: 'Até o amanhecer', x: -19, z: 6, ry: 0, d: 3.8, r: 2.9, desc: 'Aguente da meia-noite às 6h com câmeras, portas e pouca energia.', marca: () => 'Noite ' + Noite.proxima() },
  porta: { nome: 'Porteiro da Bilheteria 13', placa: 'Bilheteria 13', x: 19, z: 6, ry: 0, d: 3.8, r: 2.9, desc: 'Confira cada visitante e barre quem estiver disfarçado.', marca: () => 'Turno ' + Porteiro.proximo() },
  aventura: { nome: 'Aventura', breve: 1, x: -31, z: 27, ry: Math.PI / 2, d: 3, r: 2.4, cor: PETR, desc: 'A história do parque em capítulos, com chefes e memórias perdidas.' },
  impostor: { nome: 'Impostor', breve: 1, x: -34, z: 8, ry: Math.PI / 2, d: 3, r: 2.4, cor: '#6a2f8a', desc: 'Um dos jogadores está disfarçado. O grupo precisa descobrir quem é.' },
  cacada: { nome: 'Caçada', marca: () => 'Rodada ' + Cacada.proxima(), x: 34, z: 8, ry: -Math.PI / 2, d: 3, r: 2.4, cor: VERM, desc: 'Você controla o vilão. Pegue os personagens antes que eles liguem os geradores e fujam.' },
  meia: { nome: 'Depois da Meia-Noite', marca: () => 'Noite ' + Lua.proxima(), x: -16, z: -16, ry: 0, d: 3, r: 2.4, cor: '#3a2470', desc: 'Jogue com a versão da meia-noite e acalme todos os vilões antes de a lua se pôr.' },
  esconde: { nome: 'Esconde-esconde', marca: () => 'Rodada ' + Esconde.proxima(), x: 16, z: -16, ry: 0, d: 3, r: 2.4, cor: '#2a6a3a', desc: 'Ache os amigos escondidos pelo cenário. Depois é a sua vez de se esconder dos vilões.' }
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
  loja: { h: 'lucky', p: [-2.1, 2.7], f: ['Oi, eu sou a Lucky! Amigo novo, item novo, mochila maior?', 'Também saio para brincar: me leve com você e ninguém nos alcança.', 'Aqui eu recebo ingressos. As roupas ficam no Camarim, na tenda.'] },
  aventura: { h: 'luna', p: [-2.6, 3.1], f: ['Estou desenhando o mapa desta história. Volte em breve!'] },
  impostor: { h: 'nevoa', p: [-2.6, 3.1], f: ['Um de nós não é quem parece... mas esta porta ainda não abriu.'] },
  cacada: { h: 'zaza', p: [-2.6, 3.1], f: ['Aqui o vilão é você! Duvido que me pegue.', 'Chegue agachado e a gente demora mais para perceber.'] },
  meia: { h: 'eco', p: [-2.6, 3.1], f: ['A porta abriu! Lá dentro, quem caça é você.', 'Cuidado com os enfurecidos, de brilho vermelho. Deixe tontos antes de encostar.'] },
  esconde: { h: 'pingo', p: [-2.6, 3.1], f: ['Um, dois, três... Pode entrar, já estão todos escondidos!', 'Escute os risos. Quem se esconde nunca aguenta ficar sério.'] }
};
// os vilões em estátua, cada um perto de um lugar que combina com ele
const ESTATUAS = { ziper: [-8.5, 13, .5], bambo: [9.5, 14, -.5], tufo: [30, 20, -1.2], pix: [-24, 18, .9], volt: [-27, 40, 1.9], bolha: [27, 41, -1.9], brasa: [25, -4, -.4], pita: [-26, -4, .4], luckyvila: [13, 33, -2.4] };
