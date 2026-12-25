import { mounted } from "./rig.js";
import {
  rank,
  stats,
  price,
  improveCost,
  gear,
  ships,
  guns,
  pilots,
  skills,
  missions,
  bosses,
  level,
} from "./data.js?v=22";
import { regions } from "./encounters.js";
export const lists = { ship: ships, gun: guns, pilot: pilots, ...gear };
const titles = ["Naves", "Canhões", "Pilotos", "Escudos", "Drones", "Motores"];
const types = Object.keys(lists);
const names = {
  ship: [
    "Versátil",
    "Interceptação",
    "Blindada",
    "Ofensiva",
    "Resistente",
    "Velocidade",
    "Evasão",
    "Artilharia",
    "Escudo +50",
    "Assalto",
    "Perseguição",
    "Moedas +25%",
  ],
  pilot: skills,
  shield: ["Leve", "Alta capacidade", "Rebate no chefe", "Reduz dano em 26%"],
  drone: [
    "Intercepta tiros",
    "Repara o casco",
    "Atrai itens • +25%",
    "Mísseis de apoio",
  ],
  motor: ["Equilibrado", "Arrancada", "Dash rápido", "Alta velocidade"],
  gun: [
    "Tiro duplo",
    "Rajada rápida",
    "Atrasa inimigos",
    "Atrai inimigos",
    "Busca alvos",
    "Raio em cadeia",
    "Desacelera",
    "Perfura",
    "Explode em área",
    "Leque de 5 tiros",
    "Tiro pesado",
    "Retorna",
  ],
};
const btn = (id, txt, css = "") =>
  '<button data-id="' + id + '" class="' + css + '">' + txt + "</button>";
function portrait(type, i) {
  const face = type === "pilot",
    ship = type === "ship",
    cols = ship ? 3 : 4,
    rows = ship ? 4 : face ? 2 : 6;
  const n = i + ({ shield: 12, drone: 16, motor: 20 }[type] || 0);
  return (
    '<i class="tile ' +
    type +
    '" style="background-position:' +
    ((n % cols) * 100) / (cols - 1) +
    "% " +
    (Math.floor(n / cols) * 100) / (rows - 1) +
    '%"></i>'
  );
}
function wallet(p) {
  const l = level(p),
    start = (l - 1) ** 2 * 60,
    span = l * l * 60 - start;
  return (
    '<div class="wallet">' +
    portrait("pilot", p.pilot) +
    "<div><b>" +
    pilots[p.pilot] +
    " · LV " +
    l +
    "</b><small>" +
    (p.xp - start) +
    " / " +
    span +
    ' XP</small><meter max="' +
    span +
    '" value="' +
    (p.xp - start) +
    '"></meter></div><strong>◉ ' +
    p.cash +
    "</strong></div>"
  );
}
export function lobby(p) {
  return (
    wallet(p) +
    '<div class="stage"><div class="brand">STELLAR <em>RUNNER</em><small>ASCENSÃO GALÁCTICA</small></div>' +
    mounted(p, portrait("ship", p.ship)) +
    '<div class="plate">' +
    ships[p.ship] +
    " • NV " +
    rank(p, "ship") +
    "<small>" +
    guns[p.gun] +
    "  /  " +
    gear.shield[p.shield] +
    "  /  " +
    gear.motor[p.motor] +
    "</small></div></div>" +
    '<div class="nav">' +
    btn(
      "map",
      "Jogar • Fase " +
        p.stage +
        "<small>" +
        regions[Math.floor((p.stage - 1) / 6)] +
        "</small>",
      "gold",
    ) +
    '<div class="row">' +
    btn("build", "Hangar") +
    btn("gun", "Arsenal") +
    btn("pilot", "Pilotos") +
    '</div><div class="row">' +
    btn("training", "Treino") +
    btn("goals", "Medalhas") +
    btn("sound", p.muted ? "Som OFF" : "Som ON") +
    "</div>" +
    btn("hub", "‹ Meleka Games", "hub") +
    " <small>v2.3.0</small></div>"
  );
}
const fmt = (n) => Math.round(n * 10) / 10;
export function workshop(p, type, i) {
  const id = type + i,
    owned = p.owned.includes(id),
    using = p[type] === i,
    n = rank(p, type, i);
  const cost = using ? improveCost(p, type) : owned ? 0 : price(type, i);
  const next = { ...p, [type]: i };
  if (using && n < 8) next.ranks = { ...p.ranks, [id]: n + 1 };
  const metric = (s) =>
    ({
      ship: { Casco: s.hp, DPS: s.dps, Vel: s.speed, Escudo: s.capacity },
      gun: {
        DPS: s.dps,
        "Dano/salva": s.dps * s.delay,
        "Salvas/s": 1 / s.delay,
      },
      pilot: {
        Casco: s.hp,
        DPS: s.dps,
        "Dash (s)": s.dash,
        "Cura/s": s.regen,
        "Apoio/s": s.droneDps,
      },
      shield: { Escudo: s.capacity, "Defesa %": 100 * s.armor },
      motor: { Vel: s.speed, "Dash (s)": s.dash, Casco: s.hp },
      drone: { "DPS extra": s.droneDps, "Cura/s": s.regen, Ímã: s.magnet },
    })[type];
  const base = metric(stats(p)),
    after = metric(stats(next));
  const comparison = Object.keys(base)
    .map((k) => {
      const a = fmt(base[k]),
        b = fmt(after[k]),
        good = k === "Dash (s)" ? b < a : b > a;
      return (
        "<div><small>" +
        k +
        "</small>" +
        a +
        (a === b
          ? ""
          : ' <b class="' + (good ? "up" : "down") + '">→ ' + b + "</b>") +
        "</div>"
      );
    })
    .join("");
  const tiles = lists[type]
    .map((name, j) =>
      btn(
        "item" + j,
        portrait(type, j) +
          "<b>" +
          name +
          "</b><small>" +
          (p[type] === j
            ? "Equipado"
            : p.owned.includes(type + j)
              ? "NV " + rank(p, type, j)
              : "◉ " + price(type, j)) +
          "</small>",
        j === i ? "pick" : "",
      ),
    )
    .join("");
  const action = using
    ? n === 8
      ? "Nível máximo"
      : "Evoluir • ◉ " + cost
    : owned
      ? "Equipar"
      : "Comprar e equipar • ◉ " + cost;
  return (
    '<div class="bar">' +
    btn("build", "‹ Voltar") +
    "<b>PEÇAS</b><strong>◉ " +
    p.cash +
    "</strong></div>" +
    '<div class="tabs">' +
    types
      .map((t, j) => btn(t, titles[j], t === type ? "selected" : ""))
      .join("") +
    "</div>" +
    '<div class="inventory" tabindex="0">' +
    tiles +
    "</div>" +
    '<div class="inspect"><div class="desc">' +
    portrait(type, i) +
    "<div>" +
    lists[type][i] +
    " · NV " +
    n +
    "<small>" +
    names[type][i] +
    "</small></div>" +
    btn("map", "Missões") +
    "</div>" +
    '<div class="summary">' +
    (using && n < 8
      ? "Ao evoluir para NV " + (n + 1)
      : using
        ? "Equipado"
        : "Comparar com " + lists[type][p[type]]) +
    '</div><div class="compare">' +
    comparison +
    "</div>" +
    btn(
      "apply",
      p.cash < cost && !(using && n === 8)
        ? "Faltam " + (cost - p.cash) + " moedas"
        : action,
      "gold",
    ) +
    "</div>"
  );
}
export function route(p, n) {
  const z = Math.floor((n - 1) / 6);
  return (
    '<div class="bar">' +
    btn("home", "‹ Menu") +
    "<b>CAMPANHA</b>" +
    btn("build", "Hangar") +
    '</div><div class="routes">' +
    regions
      .map((name, i) => {
        const locked = i * 6 + 1 > p.stage;
        return (
          '<article class="' +
          (i === z ? "opened" : "") +
          '">' +
          btn(
            "zone" + i,
            '<i class="planet" style="background-position:' +
              (i % 2) * 100 +
              "% " +
              Math.floor(i / 2) * 25 +
              '%"></i><span><small>SETOR ' +
              String(i + 1).padStart(2, "0") +
              "</small>" +
              name +
              "<small>" +
              (locked ? "Libere na fase " + i * 6 : bosses[i]) +
              "</small></span><b>" +
              (locked ? "◆" : z === i ? "−" : "›") +
              "</b>",
            "region",
          ) +
          (i === z
            ? '<div class="stops">' +
              Array.from({ length: 6 }, (_, j) => {
                const f = i * 6 + j + 1;
                return btn(
                  "go" + f,
                  f +
                    "<small>" +
                    (f > p.stage ? "—" : "★".repeat(p.stars?.[f] || 0) || "•") +
                    "</small>",
                  f === n ? "selected" : f > p.stage ? "locked" : "",
                );
              }).join("") +
              "</div>"
            : "") +
          "</article>"
        );
      })
      .join("") +
    '</div><div class="depart"><small id="zone">' +
    regions[z] +
    " • " +
    missions[(n - 1) % 6] +
    "</small>" +
    btn("start", "Jogar • Fase " + n, "gold") +
    "</div>"
  );
}
export function assembly(p) {
  const s = stats(p);
  const slot = (t) =>
    btn(
      t,
      portrait(t, p[t]) +
        "<small>" +
        titles[types.indexOf(t)] +
        " · " +
        rank(p, t) +
        "</small>" +
        lists[t][p[t]],
      "socket",
    );
  return (
    '<div class="bar">' +
    btn("home", "‹ Menu") +
    "<b>HANGAR</b><strong>◉ " +
    p.cash +
    "</strong></div>" +
    '<div class="board"><div>' +
    slot("gun") +
    slot("shield") +
    slot("motor") +
    '</div><div class="model">' +
    mounted(p, portrait("ship", p.ship)) +
    "<b>" +
    ships[p.ship] +
    "</b><small>NV " +
    rank(p, "ship") +
    "</small></div><div>" +
    slot("ship") +
    slot("pilot") +
    slot("drone") +
    "</div></div>" +
    '<small>Escolha uma peça para comparar ou evoluir</small><div class="attributes">' +
    [
      ["Casco", s.hp, 340],
      ["Escudo", s.capacity, 245],
      ["DPS principal", s.dps, 240],
      ["Velocidade", s.speed, 710],
      ["Apoio / s", s.droneDps, 45],
    ]
      .map(
        ([label, v, max]) =>
          "<div>" +
          label +
          '<i><b style="width:' +
          Math.min(100, (v / max) * 100) +
          '%"></b></i><strong>' +
          fmt(v) +
          "</strong></div>",
      )
      .join("") +
    "</div>" +
    btn("map", "Missões", "gold")
  );
}
