import { mounted } from "./rig.js?v=24";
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
} from "./data.js?v=24";
import { regions } from "./encounters.js?v=24";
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
  shield: [
    "Recarga rápida",
    "Alta capacidade",
    "Devolve disparos",
    "Reduz dano em 26%",
  ],
  drone: [
    "Intercepta tiros",
    "Repara o casco",
    "Busca itens • +25%",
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
  if (type === "drone")
    return (
      '<i class="tile bot" style="background-position:' +
      (i * 100) / 3 +
      '% center"></i>'
    );
  if (type === "shield") {
    const color = ["#40eaff", "#00e4ae", "#ffbd47", "#cf84ff"][i];
    return (
      '<i class="tile field"><svg viewBox="-50 -50 100 100" height="100%" stroke-width="3" stroke="' +
      color +
      '" fill="' +
      color +
      '26"><circle r="39"/>' +
      [
        "<circle r='32'/>",
        Array.from(
          { length: 7 },
          (_, n) =>
            "<path transform='rotate(" +
            n * 60 +
            ") translate(" +
            (n ? 21 : 0) +
            " 0)' d='M0 -12L10 -6V6L0 12L-10 6V-6Z'/>",
        ).join(""),
        "<circle r='34' stroke-width='8' stroke-dasharray='39 14.4'/>",
        "<path d='M0 -45L39 -22V22L0 45L-39 22V-22ZM0 -45L0 45M-39 22L39 -22M-39 -22L39 22'/>",
      ][i] +
      "</svg></i>"
    );
  }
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
    " • M " +
    Math.floor(Math.min(30, p.master?.[p.ship] || 0) / 3) +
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
      "Mapa galáctico • Fase " +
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
    btn("shop0", "Loja") +
    btn("shop1", "Caixas") +
    btn("shop2", "Diárias") +
    '</div><div class="row">' +
    btn("training", "Treino") +
    btn("infinite", "Infinito") +
    btn("goals", "Medalhas") +
    btn("sound", p.muted ? "Som OFF" : "Som ON") +
    "</div>" +
    btn("hub", "‹ Meleka Games", "hub") +
    " <small>v2.4.0</small></div>"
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
      shield: {
        Escudo: s.capacity,
        "Recarga/s": s.recharge,
        "Defesa %": 100 * s.armor,
      },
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
  const track = regions
    .map((name, i) => {
      const x = i % 2 === 0 ? 27 : 73,
        y = 912 - i * 94;
      const state = i === z ? "opened" : i * 6 >= p.stage ? "sealed" : "";
      return (
        '<button data-id="zone' +
        i +
        '" class="orbit ' +
        state +
        '" style="top:' +
        y +
        "px;left:" +
        x +
        '%"><i class="planet" style="background-position:' +
        (i % 2) * 100 +
        "% " +
        Math.floor(i / 2) * 25 +
        '%"></i><span>' +
        String(i + 1).padStart(2, "0") +
        " • " +
        name +
        "</span></button>"
      );
    })
    .join("");
  const path = regions
    .slice(1)
    .map(
      (_, i) =>
        "C " +
        (i % 2 ? 73 : 27) +
        " " +
        (860 - i * 94) +
        " " +
        (i % 2 ? 27 : 73) +
        " " +
        (870 - i * 94) +
        " " +
        (i % 2 ? 27 : 73) +
        " " +
        (818 - i * 94),
    )
    .join(" ");
  return (
    '<div class="bar">' +
    btn("home", "‹ Menu") +
    "<b>MAPA GALÁCTICO</b>" +
    btn("build", "Hangar") +
    '</div><div class="routes"><div class="stars"><svg viewBox="0 0 100 978" preserveAspectRatio="none"><path d="M27 912 ' +
    path +
    '" stroke="#ffc368" stroke-dasharray="6 5" fill="none" stroke-width="2.6" vector-effect="non-scaling-stroke"/></svg>' +
    track +
    '</div></div><div class="depart"><b>' +
    regions[z] +
    '</b><small id="zone">' +
    bosses[z] +
    '</small><div class="stops">' +
    Array.from({ length: 6 }, (_, j) => {
      const f = z * 6 + j + 1;
      return btn(
        "go" + f,
        f +
          "<small>" +
          (f > p.stage ? "—" : "★".repeat(p.stars?.[f] || 0) || "•") +
          "</small>",
        f === n ? "selected" : f > p.stage ? "locked" : "",
      );
    }).join("") +
    "</div>" +
    btn("start", "Fase " + n + " • " + missions[(n - 1) % 6], "gold") +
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
    '<small>Maestria • Cada 3 vitórias com a nave dão +3% de dano, até 30 vitórias</small><div class="attributes">' +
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
