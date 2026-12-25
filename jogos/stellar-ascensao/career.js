import { portrait } from "./panels.js?v=27";
import {
  grades,
  rarity,
  ships,
  pilots,
  guns,
  gear,
  rank,
  price,
} from "./data.js?v=27";
import { sound } from "./audio.js?v=27";
const classes = { ship: ships, pilot: pilots, gun: guns, ...gear };

const colors = ["#ccdcee", "#64caff", "#e696ff", "#ffc348"];
const tasks = [
  ["Abata 20 inimigos", 20],
  ["Vença 2 fases", 2],
  ["Derrube 1 elite ou chefe", 1],
];
const button = (a, name, style = "") =>
  '<button class="' + style + '" data-id="' + a + '">' + name + "</button>";
const catalog = Object.entries(classes).flatMap(([type, list]) =>
  list.map((name, i) => ({ type, i, name, id: type + i })),
);
export function day(p, now = new Date()) {
  const date = now.toLocaleDateString("sv-SE");
  if (!p.daily || p.daily.date < date)
    p.daily = { date, counts: [0, 0, 0], taken: [] };
  p.cases ??= [1, 0, 0, 0];
  p.master ??= {};
  p.first ??= {};
  p.records ??= [];
}
export function credit(p, m) {
  day(p);
  const win = m.end === "win";
  p.daily.counts[0] += m.kills;
  const drops = (m.cargo || []).map((i) => "Coleta • Caixa " + grades[i]);
  if (!win) return drops.join("<br>");
  p.daily.counts[1]++;
  if (m.boss) p.daily.counts[2]++;
  const key = m.p.ship;
  const n = (p.master[key] = (p.master[key] || 0) + 1);
  const output = [
    ...drops,
    "Maestria " + ships[key] + " • " + Math.min(n, 30) + "/30",
  ];
  if (m.mode === 5 && !p.first[m.n]) {
    p.first[m.n] = true;
    const grade = m.n % 60 === 0 ? 3 : m.n % 18 === 0 ? 2 : 1;
    p.cases[grade]++;
    output.push("Caixa " + grades[grade]);
  }
  return output.join("<br>");
}
export function claim(p, i) {
  day(p);
  if (!tasks[i] || p.daily.taken.includes(i) || p.daily.counts[i] < tasks[i][1])
    return false;
  p.daily.taken.push(i);
  p.cash += [40, 75, 110][i];
  if (p.daily.taken.length === 3) p.cases[1]++;
  return true;
}
export function openCase(p, i) {
  day(p);
  if (!p.cases[i]) return;
  p.cases[i]--;
  p.opened = (p.opened || 0) + 1;
  const pool = catalog.filter((o) => rarity(o.type, o.i) === i);
  const part = pool[Math.floor(Math.random() * pool.length)];
  let coins = [35, 80, 160, 320][i],
    label = "Item desbloqueado";
  if (!p.owned.includes(part.id)) p.owned.push(part.id);
  else {
    const n = rank(p, part.type, part.i);
    if (n < 8) {
      p.ranks ??= {};
      p.ranks[part.id] = n + 1;
      label = "Repetido • NV " + n + " → " + (n + 1);
    } else {
      coins *= 3;
      label = "NV 8 • Repetido convertido em moedas";
    }
  }
  p.cash += coins;
  return { part, label, coins };
}
const prices = [580, 1550, 3450, 6900];
const types = {
  ship: "Nave",
  pilot: "Piloto",
  gun: "Canhão",
  motor: "Motor",
  drone: "Drone",
  shield: "Escudo",
};
const chest = (i) =>
  '<i class="case" style="background-position:' +
  (i * 100) / 3 +
  '% center"></i>';
function reveal(p, i, { part, label, coins }) {
  const picture = part
    ? portrait(part.type, part.i, p.ship)
    : '<i class="coin"></i>';
  return (
    '<div class="reveal" style="--accent:' +
    colors[i] +
    '"><small>CAIXA ' +
    grades[i].toUpperCase() +
    "</small><article>" +
    picture +
    "<h2>" +
    (part ? part.name : "Créditos") +
    "</h2><div>" +
    (part ? types[part.type] + " • " : "") +
    label +
    "</div><strong>◉ +" +
    coins +
    " moedas</strong></article>" +
    button("shop1", "Continuar", "gold") +
    (p.cases[i] ? button("case" + i, "Abrir outra • " + p.cases[i]) : "") +
    button("build", "Hangar") +
    "</div>"
  );
}
export function medalsPage(p, goals) {
  const won = p.medals || [];
  return (
    '<div class="bar">' +
    button("home", "‹ Menu") +
    "<b>CONQUISTAS</b><strong>" +
    won.length +
    " / " +
    goals.length +
    '</strong></div><h2>Galeria de medalhas</h2><progress max="' +
    goals.length +
    '" value="' +
    won.length +
    '"></progress><small>150 moedas por conquista ao encerrar uma missão da campanha.</small>' +
    goals
      .map(
        ([name, desc, met], i) =>
          '<article class="award ' +
          (won.includes(i) ? "earned" : "") +
          '"><i class="badge">' +
          (won.includes(i) ? "★" : String(i + 1).padStart(2, "0")) +
          "</i><div><b>" +
          name +
          "</b><small>" +
          desc +
          "</small></div><strong>" +
          (won.includes(i) ? "✓" : met(p) ? "Pronta" : "◉ 150") +
          "</strong></article>",
      )
      .join("")
  );
}
export function storePage(p, tab, message = "") {
  day(p);
  const header =
    '<div class="bar">' +
    button("home", "‹ Menu") +
    "<b>SUPRIMENTOS</b><strong>◉ " +
    p.cash +
    '</strong></div><div class="row">' +
    ["Loja", "Caixas", "Diárias"]
      .map((s, i) => button("shop" + i, s, tab === i ? "selected" : ""))
      .join("") +
    "</div>";
  let body = "";
  if (tab === 0) {
    const seed = Number(p.daily.date.replaceAll("-", ""));
    const offers = catalog.filter((o) => o.i);
    p.offers = Array.from(
      { length: 8 },
      (_, i) => offers[(seed + 9 * i) % offers.length].id,
    );
    body =
      '<h2>Ofertas do dia</h2><small>25% de desconto • Equipe suas compras no hangar.</small><div class="duo offers">' +
      p.offers
        .map((id) => {
          const o = catalog.find((x) => x.id === id);
          return (
            "<article>" +
            portrait(o.type, o.i, p.ship) +
            "<b>" +
            o.name +
            "</b><small>" +
            types[o.type] +
            " • " +
            grades[rarity(o.type, o.i)] +
            "</small>" +
            button(
              "deal" + id,
              p.owned.includes(id)
                ? "Adquirido"
                : "◉ " + Math.floor(price(o.type, o.i) * 0.75),
              p.owned.includes(id) ? "" : "gold",
            ) +
            "</article>"
          );
        })
        .join("") +
      '</div><h2>Caixas de suprimentos</h2><small>Compre com moedas do jogo e abra na aba Caixas.</small><div class="duo offers">' +
      grades
        .map(
          (g, i) =>
            "<article>" +
            chest(i) +
            g +
            button("crate" + i, "◉ " + prices[i], "gold") +
            "</article>",
        )
        .join("") +
      "</div>" +
      button("build", "Abrir hangar", "gold");
  } else if (tab === 1) {
    body =
      '<small>Cada caixa sorteia 1 dos 14 itens da sua raridade, todos com a mesma chance. Repetido sobe 1 nível. No NV 8, rende o triplo de moedas.</small><div class="duo">' +
      grades
        .map((g, i) =>
          button(
            "case" + i,
            '<i class="case" style="background-position:' +
              (i * 100) / 3 +
              '% center"></i><b style="color:' +
              colors[i] +
              '">' +
              g +
              " × " +
              p.cases[i] +
              "</b><small>" +
              (p.cases[i] ? "Abrir" : "Sem caixas") +
              "</small>",
          ),
        )
        .join("") +
      "</div><details><summary>Como ganhar • Itens por raridade</summary><p>Após 8 s e 3 abates ou contra um chefe, há 18% de chance de uma caixa por missão. Sobrevivência faz novo sorteio a cada 45 s. Pegue com a nave ou o Coletor. Treino sem prêmios.</p><p>Caixas em voo • 75% comuns, 20% raras, 4,5% épicas e 0,5% lendárias. Primeira vitória contra chefe de setor dá rara, múltiplos de 18 dão épica e cada volta completa dá lendária.</p>" +
      grades
        .map(
          (g, i) =>
            '<p><b style="color:' +
            colors[i] +
            '">' +
            g +
            "</b><br>" +
            catalog
              .filter((o) => rarity(o.type, o.i) === i)
              .map((o) => o.name)
              .join(" • ") +
            "</p>",
        )
        .join("") +
      "</details>";
  } else {
    body =
      "<h2>Missões diárias</h2><small>Renovação à meia-noite do dispositivo. Resgate as três para receber uma caixa rara.</small>" +
      tasks
        .map(
          ([text, total], i) =>
            '<div class="offer">' +
            '<i class="coin" style="width:13cqw"></i>' +
            '<div><progress max="' +
            total +
            '" value="' +
            Math.min(total, p.daily.counts[i]) +
            '"></progress>' +
            text +
            "<small>" +
            Math.min(total, p.daily.counts[i]) +
            " / " +
            total +
            " • " +
            [40, 75, 110][i] +
            " moedas</small></div>" +
            button(
              "claim" + i,
              p.daily.taken.includes(i)
                ? "Resgatada"
                : p.daily.counts[i] >= total
                  ? "Resgatar"
                  : "Em curso",
            ) +
            "</div>",
        )
        .join("");
  }
  return (
    header +
    (message ? '<div class="receipt">' + message + "</div>" : "") +
    body
  );
}
export function market(p, a) {
  day(p);
  if (a.startsWith("shop")) return storePage(p, +a.slice(4));
  if (/^crate[0-3]$/.test(a)) {
    const i = +a.slice(-1),
      cost = prices[i];
    if (p.cash < cost)
      return storePage(p, 0, "Faltam " + (cost - p.cash) + " moedas");
    p.cash -= cost;
    p.cases[i]++;
    return storePage(p, 1, "Caixa " + grades[i] + " recebida");
  }
  if (a.startsWith("deal")) {
    const id = a.slice(4),
      o = catalog.find((it) => it.id === id);
    if (!o || !p.offers?.includes(id) || p.owned.includes(id))
      return storePage(p, 0);
    const cost = Math.floor(price(o.type, o.i) * 0.75);
    if (cost > p.cash)
      return storePage(p, 0, "Faltam " + (cost - p.cash) + " moedas");
    p.cash -= cost;
    p.owned.push(id);
    return storePage(p, 0, o.name + " disponível no hangar");
  }
  if (a.startsWith("case")) {
    const msg = openCase(p, +a.slice(4));
    if (msg) {
      sound(8);
      return reveal(p, +a.slice(4), msg);
    }
    return storePage(p, 1, "Ganhe caixas nas fases ou nas diárias");
  }
  if (a.startsWith("claim"))
    return storePage(
      p,
      2,
      claim(p, +a.slice(5))
        ? p.daily.taken.length === 3
          ? "Moedas e caixa rara recebidas"
          : "Moedas recebidas"
        : "",
    );
}
export function record(p, m) {
  day(p);
  const score = m.kills * 50 + Math.floor(m.time) * 5;
  p.records = [
    { score, ship: ships[p.ship], sec: Math.floor(m.time) },
    ...p.records,
  ]
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
  const cash = Math.floor(score / 12);
  p.cash += cash;
  p.xp += cash;
  return score + " pontos • +" + cash + " XP • +" + cash + " moedas";
}
