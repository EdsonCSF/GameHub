import { ships, pilots, guns, gear, rank, price } from "./data.js?v=25";
import { sound } from "./audio.js?v=25";
const classes = { ship: ships, pilot: pilots, gun: guns, ...gear };
const grades = ["Comum", "Rara", "Épica", "Lendária"];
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
  if (!win) return "";
  p.daily.counts[1]++;
  if (m.boss) p.daily.counts[2]++;
  const key = m.p.ship;
  const n = (p.master[key] = (p.master[key] || 0) + 1);
  const output = ["Maestria " + ships[key] + " • " + Math.min(n, 30) + "/30"];
  if (!p.first[m.n]) {
    p.first[m.n] = true;
    const grade = m.n % 60 === 0 ? 3 : m.mode === 5 ? 2 : m.mode === 2 ? 1 : 0;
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
  p.cases[i]++;
  if (p.daily.taken.length === 3) p.cases[3]++;
  return true;
}
export function openCase(p, i) {
  day(p);
  if (!p.cases[i]) return;
  p.cases[i]--;
  const coins = [90, 195, 390, 720][i];
  p.cash += coins;
  const possible = catalog.filter(
    (o) =>
      o.i &&
      !p.owned.includes(o.id) &&
      price(o.type, o.i) <= [240, 560, 1050, Infinity][i],
  );
  const pick = possible[Math.floor(Math.random() * possible.length)];
  if (pick) {
    p.owned.push(pick.id);
    return pick.name + " desbloqueado • +" + coins + " moedas";
  }
  const upgrades = catalog.filter(
    (o) => p.owned.includes(o.id) && rank(p, o.type, o.i) < 8,
  );
  const item = upgrades[Math.floor(Math.random() * upgrades.length)];
  if (item) {
    p.ranks ??= {};
    p.ranks[item.id] = rank(p, item.type, item.i) + 1;
    return item.name + " NV " + p.ranks[item.id] + " • +" + coins + " moedas";
  }
  p.cash += coins;
  return "+" + coins * 2 + " moedas";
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
      { length: 4 },
      (_, i) => offers[(seed + 9 * i) % offers.length].id,
    );
    body =
      "<h2>Ofertas do dia</h2><small>25% de desconto • A compra mantém sua montagem atual</small>" +
      p.offers
        .map((id) => {
          const o = catalog.find((it) => it.id === id);
          return (
            '<div class="offer"><div>' +
            o.name +
            "<small>" +
            {
              ship: "Nave",
              gun: "Canhão",
              pilot: "Piloto",
              shield: "Escudo",
              motor: "Motor",
              drone: "Drone",
            }[o.type] +
            "</small></div>" +
            button(
              "deal" + id,
              p.owned.includes(id)
                ? "Adquirido"
                : "◉ " + Math.floor(price(o.type, o.i) * 0.75),
            ) +
            "</div>"
          );
        })
        .join("") +
      button("build", "Abrir hangar", "gold");
  } else if (tab === 1) {
    body =
      '<small>Primeira vitória de cada fase nesta atualização e missões diárias concedem caixas. Cada uma contém moedas e um item disponível ou uma melhoria.</small><div class="duo">' +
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
      "</div>";
  } else {
    body =
      "<h2>Missões diárias</h2><small>Renovação à meia-noite do dispositivo. Complete as três para receber uma caixa lendária.</small>" +
      tasks
        .map(
          ([text, total], i) =>
            '<div class="offer"><div>' +
            text +
            "<small>" +
            Math.min(total, p.daily.counts[i]) +
            " / " +
            total +
            " • " +
            grades[i] +
            "</small></div>" +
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
      return storePage(p, 1, msg);
    }
    return storePage(p, 1, "Ganhe caixas nas fases ou nas diárias");
  }
  if (a.startsWith("claim"))
    return storePage(
      p,
      2,
      claim(p, +a.slice(5)) ? "Recompensa enviada para Caixas" : "",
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
