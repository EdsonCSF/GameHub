export const cards = [
  ["Rajada", "Mais um disparo", (m) => m.extra++],
  ["Barreira", "Recupera todo o escudo", (m) => (m.shield = m.capacity)],
  ["Potência", "+35% de dano", (m) => (m.dps *= 1.35)],
  [
    "Oficina",
    "Restaura 50% do casco",
    (m) => (m.hp = Math.min(m.max, m.hp + m.max * 0.5)),
  ],
  ["Reator", "Recarrega as quatro habilidades", (m) => m.cool.fill(0)],
  [
    "Turbina",
    "+25% de velocidade e +20 de casco",
    (m) => {
      m.speed *= 1.25;
      m.max += 20;
      m.hp += 20;
    },
  ],
  [
    "Fortaleza",
    "+45 de casco e blindagem",
    (m) => {
      m.armor = Math.min(0.5, m.armor + 0.07);
      m.max += 45;
      m.hp += 45;
    },
  ],
  [
    "Pulso",
    "Limpa os tiros e lança uma bomba",
    (m) => {
      m.cool[1] = 0;
      m.skill(1);
    },
  ],
];
export const goals = [
  ["Primeiro voo", "Vença uma missão", (p) => p.wins >= 1],
  ["Mira fria", "10 abates sem sofrer dano", (p) => p.combo >= 10],
  ["Intocável", "Termine com o casco intacto", (p) => p.perfect],
  ["Caça-chefes", "Derrube um chefe de setor", (p) => p.bossWins > 0],
  ["Veterano", "Vença 20 missões", (p) => p.wins >= 20],
  ["Arsenal", "Adquira 5 itens", (p) => p.owned.length >= 11],
  ["Guardião", "Defenda a base com 100%", (p) => p.guardian],
  ["Ascensão", "Vença o Imperador do Vazio", (p) => p.final],
  [
    "Frota de elite",
    "Tenha 6 naves",
    (p) => p.owned.filter((k) => k.startsWith("ship")).length >= 6,
  ],
  ["Hangar completo", "Desbloqueie os 56 itens", (p) => p.owned.length >= 56],
  [
    "Engenharia",
    "Leve uma peça ao NV 8",
    (p) => Object.values(p.ranks || {}).includes(8),
  ],
  ["Resgate orbital", "Colete 5 caixas em batalha", (p) => p.recovered >= 5],
  ["Carga preciosa", "Colete 25 caixas em batalha", (p) => p.recovered >= 25],
  ["Intendente", "Abra 10 caixas", (p) => p.opened >= 10],
  ["Demolidor", "Destrua 250 inimigos na campanha", (p) => p.destroyed >= 250],
  [
    "Lenda estelar",
    "Destrua 1.000 inimigos na campanha",
    (p) => p.destroyed >= 1000,
  ],
  ["Precisão", "Faça uma série de 30 abates", (p) => p.combo >= 30],
  ["Caçada", "Vença 10 chefes", (p) => p.bossWins >= 10],
  ["Comandante", "Vença 50 missões", (p) => p.wins >= 50],
  [
    "As da frota",
    "Acumule 30 vitórias com a mesma nave",
    (p) => Object.values(p.master || {}).some((x) => x >= 30),
  ],
  ["Segunda órbita", "Vença a fase 120", (p) => p.stage > 120],
  [
    "Colecionador",
    "Conquiste 90 estrelas",
    (p) => Object.values(p.stars || {}).reduce((a, b) => a + b, 0) >= 90,
  ],
  ["Contra-ataque", "Rebata 10 projéteis com defesa perfeita",p=>p.parries>=10],
  ["Muralha estelar", "Rebata 100 projéteis com defesa perfeita",p=>p.parries>=100],
  ["Interceptador", "Destrua 10 orbes com tiros",p=>p.stops>=10],
  ["Antimatéria", "Destrua 50 orbes com tiros",p=>p.stops>=50],
  ["Duelo aéreo", "Abata 10 ases de marcas douradas",p=>p.aces>=10],
  ["Esquadrão de ouro", "Abata 100 ases de marcas douradas",p=>p.aces>=100],
];
export function reward(p, m) {
  const won = m.end === "win",
    n = m.n;
  for(const id of ["parries","stops","aces"]) p[id]=(p[id]||0)+(m[id]||0);
  p.destroyed = (p.destroyed || 0) + m.kills;
  p.combo = Math.max(p.combo || 0, m.best);
  if (won) {
    p.wins = (p.wins || 0) + 1;
    if (m.mode === 5) p.bossWins = (p.bossWins || 0) + 1;
    if (m.hp >= m.max) p.perfect = true;
    if (n === 60) p.final = true;
    if (m.mode === 3 && m.base === 100) p.guardian = true;
    p.stage = Math.max(p.stage, n + 1);
    p.stars ??= {};
    p.stars[n] = Math.max(
      p.stars[n] || 0,
      1 + Number(m.hp >= m.max * 0.5) + Number(m.hp >= m.max * 0.9),
    );
  }
  p.medals ??= [];
  const medals = [];
  goals.forEach(([name, , check], i) => {
    if (check(p) && !p.medals.includes(i)) {
      medals.push(name);
      p.medals.push(i);
    }
  });
  const z = Math.floor((n - 1) / 6);
  const base = m.mode === 5 ? 260 + z * 34 : 90 + z * 16 + m.mode * 8;
  const xp = won
    ? base + Math.min(m.kills, 30) * 2
    : Math.min(Math.floor(base * 0.15), m.kills * 3);
  const cash =
    Math.floor(xp * (p.ship === 11 || p.drone === 2 ? 1.25 : 1)) +
    m.salvage +
    medals.length * 150;
  p.xp += xp;
  p.cash += cash;
  return { xp, cash, medals };
}
