export const ships =
  "One Veloz Tanque Elite-X Equilibrada Rapish Fantasma Destruidora Guardiã Dark Neon Gold".split(
    " ",
  );
export const guns =
  "Plasma Laser Íons Gravidade Mísseis Tesla Criogênico Partículas Antimatéria Solar Orbital Lâminas".split(
    " ",
  );
export const pilots = "Lia Bento Yumi Davi Íris Atlas Sol Kael".split(" ");
export const skills = [
  "Dash rápido",
  "+40 de casco",
  "Pulso reforçado",
  "Míssil auxiliar",
  "Camuflagem após impacto",
  "Reparo contínuo",
  "+15% de dano",
  "Drone auxiliar",
];
export const bosses =
  "Leviatã Orbital|Colosso de Ferro|Espectro Rubro|Devorador|Imperatriz Glacial|Hélios|Rainha da Colmeia|Ômega-9|Singularidade|Imperador do Vazio|Tubarão Azul|Britador|Morcego Carmesim|Espectro de Marfim|Raia Boreal|Serafim Solar|Besouro Ônix|Caranguejo de Aço|Louva-Deus Astral|Monarca Sombrio".split(
    "|",
  );
export const missions = [
  "Patrulha",
  "Formações",
  "Interceptar a elite",
  "Defender a base",
  "Invasão",
  "Chefe",
];
export const colors = [
  "#55edff",
  "#ff4545",
  "#698fff",
  "#af58ff",
  "#ffae49",
  "#95dfff",
  "#c5ffff",
  "#ffee77",
  "#ff44ca",
  "#ff9b39",
  "#ffffff",
  "#99ff33",
];
export const key = "meleka.stellar.ascensao.v2";
export const initial = () => ({
  shield: 0,
  drone: 0,
  motor: 0,
  stage: 1,
  xp: 0,
  cash: 0,
  ship: 0,
  gun: 0,
  pilot: 0,
  owned: ["shield0", "drone0", "motor0", "ship0", "gun0", "pilot0"],
  power: 0,
});
export const level = (p) => 1 + Math.floor(Math.sqrt(p.xp / 60));
export const gear = {
  shield: [
    "Bolha",
    "Colmeia",
    "Refletor",
    "Prisma",
    "Brasa",
    "Geada",
    "Égide",
    "Vórtice",
  ],
  drone: [
    "Sentinela",
    "Médico",
    "Coletor",
    "Artilheiro",
    "Condutor",
    "Sitiador",
    "Lâmina",
    "Custódio",
  ],
  motor: [
    "Turbo",
    "Duplo",
    "Iônico",
    "Fusão",
    "Nitro",
    "Polar",
    "Dobra",
    "Aurora",
  ],
};
export const grades = ["Comum", "Rara", "Épica", "Lendária"];
export const rarity = (type, i) =>
  Math.floor(i / (type === "ship" || type === "gun" ? 3 : 2));
export const rival = (zone, cycle, elite = false) =>
  zone + 10 * ((cycle + Number(elite)) % 2);
export const rank = (p, type, i = p[type]) => p.ranks?.[type + i] || 1;
export const price = (type, i) =>
  [1, 2, 3, 5][rarity(type, i)] *
  i *
  { ship: 145, pilot: 130, gun: 110, shield: 185, motor: 170, drone: 200 }[
    type
  ];
export const improveCost = (p, type) => Math.round(95 * rank(p, type) ** 1.45);
export function stats(p) {
  const s = p.ship,
    g = p.gun,
    m = p.motor,
    d = p.drone,
    l = level(p) - 1;
  const bonus = (t) => rank(p, t) - 1;
  const completed = Math.floor(((p.stage || 1) - 1) / 60);
  const hp = Math.round(
    ([110, 82, 192, 118, 145, 76, 98, 152, 135, 122, 96, 126][s] +
      (p.pilot === 1 ? 40 : 0) +
      [0, 0, 18, 0, -12, 32, 0, 16][m]) *
      (1 + bonus("ship") * 0.115 + bonus("pilot") * 0.035) *
      (1 + 0.03 * l + 0.15 * completed),
  );
  const speed = Math.round(
    ([340, 475, 238, 370, 325, 515, 430, 275, 302, 388, 444, 355][s] +
      [0, 68, -18, 104, 148, -26, 46, 85][m]) *
      (1 + 0.045 * bonus("motor")),
  );
  const delay =
    [0.17, 0.065, 0.32, 0.52, 0.46, 0.23, 0.27, 0.31, 0.64, 0.38, 0.73, 0.26][
      g
    ] /
    (1 + 0.025 * bonus("gun"));
  const damage =
    (1 + p.power * 0.12 + bonus("gun") * 0.125 + bonus("pilot") * 0.042) *
    (1 + 0.02 * l + 0.1 * completed) *
    (p.pilot === 6 ? 1.15 : 1) *
    [1, 0.91, 1.03, 1.18, 1.09, 1.08, 1.14, 1.39, 0.99, 1.23, 1.29, 1.32][s];
  const dps =
    (1 + 0.03 * Math.min(10, Math.floor((p.master?.[s] || 0) / 3))) *
    [48, 65, 53, 56, 45, 52, 50, 62, 73, 80, 90, 59][g] *
    damage;
  const capacity = Math.round(
    ([55, 114, 66, 82, 92, 108, 156, 102][p.shield] + (s === 8 ? 50 : 0)) *
      (1 + 0.14 * bonus("shield") + 0.015 * l),
  );
  const dash = Math.max(
    1.5,
    [5, 5.6, 3.2, 4.3, 5.1, 4.8, 2.7, 3.8][m] * (p.pilot === 0 ? 0.65 : 1) -
      0.18 * bonus("motor"),
  );
  const droneDps =
    ([6, 3, 4, 18, 12, 19, 16, 9][d] +
      (p.pilot === 3 ? 10 : p.pilot === 7 ? 13 : 0)) *
    (1 + 0.15 * bonus("drone"));
  const regen =
    (d === 1 ? 1.6 + 0.45 * bonus("drone") : 0) + (p.pilot === 5 ? 1.5 : 0);
  const armor =
    [0, 0, 0.06, 0, 0, 0.12, 0, 0.04][m] +
    (p.shield === 3 ? 0.26 : p.shield === 6 ? 0.16 : 0);
  return {
    hp,
    speed,
    delay,
    damage,
    dps,
    capacity,
    dash,
    droneDps,
    regen,
    armor,
    magnet: d === 2 ? 210 + 20 * bonus("drone") : 90,
    recharge:
      capacity *
      [0.115, 0.048, 0.055, 0.064, 0.074, 0.07, 0.035, 0.091][p.shield],
    droneLevel: rank(p, "drone"),
  };
}
