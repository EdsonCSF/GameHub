import { sector } from "./campaign.js?v=29";
import { mounted } from "./rig.js?v=29";
import {
  rarity,
  grades,
  rival,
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
} from "./data.js?v=29";
import { regions } from "./encounters.js?v=29";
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
    "Contra-ataca ao sofrer dano",
    "Gela inimigos e tiros",
    "Alta carga e +16% defesa",
    "Limpa tiros ao quebrar",
  ],
  drone: [
    "Intercepta tiros",
    "Repara o casco",
    "Busca itens • +25%",
    "Mísseis de apoio",
    "Raio em cadeia",
    "Explosão em área",
    "Lâmina perfurante",
    "Recarrega o escudo",
  ],
  motor: [
    "Equilibrado",
    "Arrancada",
    "Dash rápido",
    "Alta velocidade",
    "Velocidade extrema",
    "Blindagem +12%",
    "Dash mais frequente",
    "Dash recupera 12% de escudo",
  ],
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
export function portrait(type, i, shipId = 0) {
  if (i >= 4 && ["shield", "motor", "drone"].includes(type)) {
    const y = { shield: 0, drone: 50, motor: 100 }[type];
    return (
      '<i class="tile ' +
      (type === "shield" ? "field" : "bot") +
      ' prime" style="background-position:' +
      ((i - 4) * 100) / 3 +
      "% " +
      y +
      '%">' +
      (type === "shield" ? portrait("ship", shipId) : "") +
      "</i>"
    );
  }
  if (type === "drone")
    return (
      '<i class="tile bot" style="background-position:' +
      (i * 100) / 3 +
      '% center"></i>'
    );
  if (type === "shield")
    return (
      '<i class="tile field" style="background-position:' +
      (i * 100) / 3 +
      '% 0">' +
      portrait("ship", shipId) +
      "</i>"
    );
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
    '<div class="stage"><img class="wordmark" src="art/title.webp" alt="Stellar Runner • Ascensão Galáctica">' +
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
        regions[sector(p.stage).z] +
        " • Rival LV " +
        sector(p.stage).lv +
        "</small>",
      "gold",
    ) +
    '<div class="row">' +
    btn("build", "Hangar") +
    btn("gun", "Arsenal") +
    btn("pilot", "Pilotos") +
    '</div><div class="row">' +
    btn("shop0", "Loja") +
    btn("shop1", "Caixas • " + p.cases.reduce((a, b) => a + b, 0)) +
    btn("shop2", "Diárias") +
    '</div><div class="row">' +
    btn("training", "Treino") +
    btn("infinite", "Sobreviver") +
    btn("goals", "Medalhas") +
    btn("sound", p.muted ? "Som OFF" : "Som ON") +
    "</div>" +
    btn(
      "hub",
      '<img src="../../arcade/slime.webp" alt="Voltar ao Meleka Games"> Meleka',
      "hub",
    ) +
    " <small>v2.9.0</small></div>"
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
        portrait(type, j, p.ship) +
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
    portrait(type, i, p.ship) +
    "<div>" +
    lists[type][i] +
    " · NV " +
    n +
    "<small>" +
    grades[rarity(type, i)] +
    " • " +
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
  const { z, cycle, lv } = sector(n);
  const points = [
    [88, 702],
    [562, 618],
    [95, 549],
    [571, 478],
    [93, 412],
    [579, 341],
    [99, 271],
    [571, 193],
    [105, 125],
    [570, 51],
  ];
  const track = points
    .map(([x, y], i) => {
      const id = i + cycle * 10;
      return (
        '<button aria-label="' +
        regions[i] +
        '" data-id="zone' +
        id +
        '" class="pin ' +
        (i === z ? "opened" : id * 6 >= p.stage ? "pending" : "cleared") +
        '" style="left:' +
        x / 6.6 +
        "%;top:" +
        y / 7.95 +
        '%"></button>'
      );
    })
    .join("");
  return (
    '<div class="bar">' +
    btn("home", "‹ Menu") +
    "<b>MAPA GALÁCTICO</b>" +
    btn("build", "Hangar") +
    "</div>" +
    (p.stage > 60
      ? '<div class="cycles">' +
        (cycle ? btn("prevCycle", "‹ Volta") : "<span></span>") +
        "Volta " +
        (cycle + 1) +
        (p.stage > 60 * (cycle + 1)
          ? btn("nextCycle", "Volta ›")
          : "<span></span>") +
        "</div>"
      : "") +
    '<div class="routes"><div class="originalMap">' +
    track +
    '</div></div><div class="depart"><b>' +
    regions[z] +
    '</b><small id="zone">' +
    bosses[rival(z, cycle, (n - 1) % 6 === 2)] +
    " • Rival LV " +
    lv +
    '</small><div class="stops">' +
    Array.from({ length: 6 }, (_, j) => {
      const f = cycle * 60 + z * 6 + j + 1;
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
import {paths,path,mastery} from './nova.js?v=29'
export function assembly(p) {
  const s = stats(p);
  const slot = (t) =>
    btn(
      t,
      portrait(t, p[t], p.ship) +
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
    "<small>LV " +
    level(p) +
    ' • Cada nível dá +3% de casco e +2% de dano.<br>Por volta completa • +15% de casco e +10% de dano.<br>Maestria • +3% de dano a cada 3 vitórias, até 30 vitórias.</small><div class="attributes">' +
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
    '<div class="row">'+btn("tactics","Doutrinas • "+paths[path(p)]+" "+(mastery(p)+1),"selected")+btn("map", "Missões", "gold")+'</div>'
  );
}
