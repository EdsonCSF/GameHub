import { upgradeSave, sector } from "./campaign.js?v=29";
import { medalsPage, market, record, credit, day } from "./career.js?v=29";
import { rank, price, improveCost } from "./data.js?v=29";
import { assembly, lobby, route, workshop, lists } from "./panels.js?v=29";
import {tactics} from './nova.js?v=29'
let selection = 0;
import { audio, sound, quiet, score, cue } from "./audio.js?v=29";
import { cards, goals, reward } from "./upgrades.js?v=29";
import { regions, attacks } from "./encounters.js?v=29";
import { bosses } from "./data.js?v=29";
import {
  gear,
  ships,
  guns,
  pilots,
  skills,
  missions,
  level,
  stats,
  key,
  initial,
} from "./data.js?v=29";
import { Battle } from "./battle.js?v=29";
import { render, preload } from "./render.js?v=29";
import {
  loading,
  opening,
  animate,
  depart,
  soundLabel,
} from "./opening.js?v=29";
const panel = document.querySelector("section"),
  canvas = document.querySelector("canvas"),
  ctx = canvas.getContext("2d");
if (ctx.setTransform) {
  canvas.width = 630;
  canvas.height = 1125;
  ctx.setTransform(1.5, 0, 0, 1.5, 0, 0);
}
let trainingId = 0;
let practice = false,
  options = [];
let p = initial(),
  game,
  active = false,
  chosen = 1,
  category = "ship",
  saved = true,
  drag = null;
try {
  Object.assign(p, JSON.parse(localStorage.getItem(key)));
} catch {
  saved = false;
}
upgradeSave(p);
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(p));
  } catch {
    saved = false;
  }
}
function screen(html, style = "") {
  quiet();
  panel.className = style;
  panel.innerHTML = html;
  panel.scrollTop = 0;
  drag = null;
}
const button = (id, title, style = "") =>
  '<button class="' + style + '" data-id="' + id + '">' + title + "</button>";
const back = button("home", "‹ Menu");
const balance = () =>
  '<div class="row"><span>✦ LV ' +
  level(p) +
  " • " +
  p.xp +
  ' XP</span><span style="color:gold">◉ ' +
  p.cash +
  "</span>" +
  (!saved ? "Sem salvamento" : "") +
  "</div>";
function badge(i) {
  return (
    '<i style="background-position:' +
    ((i % 4) * 100) / 3 +
    "% " +
    (Math.floor(i / 4) * 100) / 3 +
    '%"></i>'
  );
}
function home() {
  day(p);
  practice = false;
  active = false;
  game = null;
  ctx.clearRect(0, 0, 420, 750);
  screen(lobby(p), "home");
}
function title() {
  day(p);
  active = false;
  game = null;
  screen(opening(p), "opening");
  animate(panel);
}
function training() {
  screen(
    back +
      '<h2>Treino de chefes</h2><small>Teste livre • Sem XP, moedas ou avanço</small><div class="duo">' +
      bosses
        .map((name, i) =>
          button(
            "boss" + i,
            '<div class="boss ' +
              (i >= 10 ? "challenger" : "") +
              '" style="background-position:' +
              (i % 2) * 100 +
              "% " +
              Math.floor((i % 10) / 2) * 25 +
              '%"></div>' +
              name +
              "<br><small>" +
              attacks[i] +
              "</small>",
          ),
        )
        .join("") +
      "</div>",
  );
}
function hangar(reset = false) {
  practice = false;
  const y = reset ? 0 : panel.querySelector?.(".inventory")?.scrollTop || 0;
  screen(workshop(p, category, selection), "workshop");
  const inv = panel.querySelector?.(".inventory");
  if (inv) {
    inv.scrollTop = y;
    if (reset) inv.querySelector(".pick")?.scrollIntoView({ block: "nearest" });
  }
}
function map() {
  practice = false;
  screen(route(p, chosen), "campaign");
  panel.querySelector?.(".opened")?.scrollIntoView({ block: "nearest" });
}
const actions = ["Dash", "Bomba", "Escudo", "Especial"];
function resume() {
  game.training = practice;
  screen(
    button("pause", "Ⅱ", "pause") +
      '<div class="controls">' +
      actions.map((a, i) => button("use" + i, a)).join("") +
      "</div>",
    "flight",
  );
  active = true;
  score(game);
}
function pause() {
  if (!active || game.end) return;
  active = false;
  screen(
    "<h2>Pausa</h2>Arraste para pilotar. Tiro automático. Dash ataca à frente e volta sem sofrer dano.<br>Escudo no impacto devolve tiros. Mire nos orbes para destruí-los. Ases dourados rendem 12 moedas.<br>Teclado WASD ou setas e teclas 1–4." +
      button("resume", "Continuar", "gold") +
      back,
    "modal",
  );
}
function finish() {
  active = false;
  const won = game.end === "win";
  if (game.endless) {
    const score =
      record(p, game) +
      "<small>Caixas coletadas • " +
      game.cargo.length +
      "</small>";
    save();
    return screen(
      "<h2>Fim da jornada</h2>" +
        score +
        button("infinite", "Classificação") +
        back,
      "modal",
    );
  }
  if (practice)
    return screen(
      "<h2>Treino • " +
        (won ? "Vitória" : "Derrota") +
        "</h2>" +
        bosses[game.bossId] +
        " • " +
        Math.floor(game.time) +
        " s" +
        button("start", "Repetir", "gold") +
        button("training", "Outros chefes") +
        back,
      "modal",
    );
  const firstCycle = won && chosen % 60 === 0 && chosen === p.stage;
  const oldLV = level(p),
    oldStats = stats(p);
  const progress = credit(p, game);
  const { xp, cash, medals } = reward(p, game);
  const gains =
    level(p) > oldLV
      ? "<strong>LV " +
        oldLV +
        " → " +
        level(p) +
        "<br>Casco +" +
        (stats(p).hp - oldStats.hp) +
        " • DPS +" +
        (stats(p).dps - oldStats.dps).toFixed(1) +
        "</strong>"
      : "";
  save();
  screen(
    "<h2>" +
      (won
        ? firstCycle
          ? "Volta concluída<small>+15% de casco e +10% de dano base</small>"
          : "Missão cumprida"
        : game.base <= 0
          ? "Base destruída"
          : "Nave destruída") +
      "</h2>" +
      (won ? "★".repeat(p.stars[chosen]) : "") +
      "<br>Fase " +
      chosen +
      " • " +
      game.kills +
      (game.kills === 1 ? " abate • Sequência " : " abates • Sequência ") +
      game.best + "<br>Rebotes " + game.parries + " • Orbes destruídos " + game.stops +
      "<br>+" +
      xp +
      " XP • +" +
      cash +
      " moedas<br>" +
      medals.join(" • ") +
      "<small>" +
      progress +
      "</small>" +
      gains +
      balance() +
      button(
        won ? "next" : "start",
        won ? "Próxima fase" : "Tentar de novo",
        "gold",
      ) +
      button("build", "Hangar") +
      back,
    "modal",
  );
}
panel.onpointerdown = (e) => {
  const id = e.target.closest("button")?.dataset.id;
  if (active && id?.startsWith("use")) {
    e.preventDefault();
    game.skill(+id.slice(3));
  }
};
panel.onclick = (e) => {
  const a = e.target.closest("button")?.dataset.id;
  if (!a) return;
  if (/^(shop|deal|case|claim|crate)/.test(a)) {
    audio(!p.muted);
    const html = market(p, a);
    save();
    return screen(html, "market");
  }
  if (a === "infinite") {
    return screen(
      back +
        "<h2>Sobrevivência</h2><p>O setor muda a cada 25 segundos. Sobreviva e bata seu recorde.</p>" +
        button("survive", "Decolar", "gold") +
        "<h2>Top 5 local</h2>" +
        (p.records
          .map(
            (r, i) =>
              '<p class="award">' +
              (i + 1) +
              " • " +
              r.ship +
              " • " +
              r.sec +
              " s • " +
              r.score +
              " pts</p>",
          )
          .join("") || "Sem recordes"),
    );
  }
  if (a === "survive") {
    practice = false;
    audio(!p.muted);
    game = new Battle(p, 1);
    game.endless = true;
    game.duration = Infinity;
    return resume();
  }
  if (a === "enter" || a === "lobby") {
    audio(!p.muted);
    if (!p.muted) cue(1);
    return depart(panel, () => {
      if (a === "lobby") return home();
      chosen = p.stage;
      map();
    });
  }
  if (a === "mute") {
    p.muted = !p.muted;
    save();
    audio(!p.muted);
    if (!p.muted) cue(0);
    e.target.closest("button").textContent = soundLabel(p);
    return;
  }
  if (a === "sound") {
    p.muted = !p.muted;
    save();
    audio(!p.muted);
    return home();
  }
  if(a==='tactics'||/^path[012]$/.test(a)){
    if(a!=='tactics'){p.paths??={};p.paths[p.ship]=Number(a.at(-1));save()}
    return screen(tactics(p),'market')
  }
  if (a === "training") return training();
  if (a === "goals") return screen(medalsPage(p, goals), "market");
  if (a === "prevCycle" || a === "nextCycle") {
    const cycle = sector(chosen).cycle + (a === "prevCycle" ? -1 : 1);
    chosen = Math.min(p.stage, Math.max(1, 60 * cycle + 60));
    return map();
  }
  if (a.startsWith("zone")) {
    const z = +a.slice(4);
    if (z * 6 + 1 > p.stage) {
      document.querySelector("#zone").textContent =
        "Vença a fase " + z * 6 + " para liberar este setor";
      return;
    }
    chosen = Math.min(p.stage, z * 6 + 6);
    return map();
  }
  if (a.startsWith("boss")) {
    practice = true;
    trainingId = +a.slice(4);
    chosen = sector(p.stage).cycle * 60 + ((trainingId % 10) + 1) * 6;
    audio(!p.muted);
    game = new Battle(p, chosen);
    if (practice) game.bossId = trainingId;
    return resume();
  }
  if (a === "hub") {
    if (parent !== window)
      parent.postMessage(
        { type: "meleka-home", game: "ascensao" },
        location.origin,
      );
    else location.href = "../../";
    return;
  }
  if (a === "home") return home();
  if (a === "build") {
    practice = false;
    return screen(assembly(p), "assembly");
  }
  if (a === "map") {
    chosen = p.stage;
    return map();
  }
  if (/^go[0-9]/.test(a)) {
    const f = +a.slice(2);
    if (f > p.stage) {
      document.querySelector("#zone").textContent =
        "Vença a fase " + (f - 1) + " para liberar";
      return;
    }
    chosen = f;
    return map();
  }
  if (Object.hasOwn(lists, a)) {
    category = a;
    selection = p[a];
    return hangar(true);
  }
  if (a.startsWith("item")) {
    selection = +a.slice(4);
    return hangar();
  }
  if (a === "apply") {
    const i = selection,
      id = category + i,
      n = rank(p, category, i);
    const same = p[category] === i,
      owned = p.owned.includes(id);
    if (same && n >= 8) return;
    const cost = same
      ? improveCost(p, category)
      : owned
        ? 0
        : price(category, i);
    if (p.cash < cost) return;
    p.cash -= cost;
    if (same) {
      p.ranks ??= {};
      p.ranks[id] = n + 1;
    } else {
      if (!owned) p.owned.push(id);
      p[category] = i;
    }
    save();
    return hangar();
  }
  if (a === "next") chosen++;
  if (a === "next" || a === "start") {
    audio(!p.muted);
    game = new Battle(p, chosen);
    if (practice) game.bossId = trainingId;
    return resume();
  }
  if (a === "pause") return pause();
  if (a === "resume") return resume();
  if (a.startsWith("use")) game.skill(+a.slice(3));
  if (a.startsWith("card")) {
    cards[options[+a.slice(4)]][2](game);
    resume();
  }
};
canvas.onpointerdown = (e) => {
  if (!active) return;
  canvas.setPointerCapture(e.pointerId);
  drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
};
canvas.onpointermove = (e) => {
  if (!active || drag?.id !== e.pointerId) return;
  const k = 510 / canvas.clientWidth,
    d = game.target;
  d.x = Math.min(396, Math.max(24, d.x + k * (e.clientX - drag.x)));
  d.y = Math.min(
    695,
    Math.max(game.boss ? 260 : 95, d.y + k * (e.clientY - drag.y)),
  );
  drag.x = e.clientX;
  drag.y = e.clientY;
};
canvas.onlostpointercapture = () => (drag = null);
const keys = new Set();
window.onkeydown = (e) => {
  if (!active) return;
  keys.add(e.key.toLowerCase());
  if (e.key === "Escape") pause();
  if (/^[1-4]$/.test(e.key)) game.skill(+e.key - 1);
};
window.onkeyup = (e) => keys.delete(e.key.toLowerCase());
window.onblur = () => {
  keys.clear();
  pause();
};
document.onvisibilitychange = () => {
  if (document.hidden) pause();
};
let last = 0,
  acc = 0;
function frame(now) {
  requestAnimationFrame(frame);
  const elapsed = Math.min(0.1, (now - last) / 1000);
  acc += elapsed * (game?.cast?.age < .62 ? .64 : game?.kick > 0 ? .8 : 1);
  last = now;
  if (!active) {
    acc = 0;
    return;
  }
  const held = (a, b) => Number(keys.has(a) || keys.has(b));
  while (acc >= 1 / 60) {
    let d = game.target;
    d.x = Math.max(
      24,
      Math.min(
        396,
        d.x + 7 * (held("d", "arrowright") - held("a", "arrowleft")),
      ),
    );
    d.y = Math.max(
      game.boss ? 260 : 95,
      Math.min(695, d.y + 7 * (held("s", "arrowdown") - held("w", "arrowup"))),
    );
    if (d.y > 555) d.x = Math.max(99, Math.min(321, d.x));
    game.tick(1 / 60);
    if (!practice && game.cargo.length > (game.deposited || 0)) {
      day(p);
      const grade = game.cargo.at(-1);
      p.cases[grade]++;
      p.recovered = (p.recovered || 0) + 1;
      game.deposited = game.cargo.length;
      save();
    }
    acc -= 1 / 60;
  }
  render(ctx, game);
  panel.querySelectorAll(".controls button").forEach((btn, i) => {
    const txt = actions[i];
    btn.disabled = game.intro > 0;
    if (game.cool[i]) btn.dataset.time = Math.ceil(game.cool[i]) + "s";
    else delete btn.dataset.time;
    if (btn.textContent !== txt) btn.textContent = txt;
  });
  if (game.end) {
    if ((game.boss && game.end === "win") || game.hp <= 0) {
      if (!game.outro) {
        sound(5, 0.78);
        screen("", "flight");
      }
      if (
        game.outro < (game.end === "win" ? 1.2 : 0.58) &&
        game.outro + elapsed >= (game.end === "win" ? 1.2 : 0.58)
      )
        sound(9, game.end === "win" ? 0.95 : 1.2);
      game.outro = (game.outro || 0) + elapsed;
      if (game.outro < (game.end === "win" ? 4.6 : 3.52)) return;
    }
    return finish();
  }
  if (
    (game.boss || game.duration - game.time > 3) &&
    !game.cast && game.time > 10 + 14 * (game.card || 0) &&
    (!game.endless || !game.card || game.card < 8)
  ) {
    active = false;
    game.card = (game.card || 0) + 1;
    options = [0, 1, 2, 3, 4, 5, 6, 7];
    for (let i = 7; i > 0; i--) {
      let j = Math.floor(Math.random() * (i + 1));
      [options[i], options[j]] = [options[j], options[i]];
    }
    screen(
      "<h2>Melhoria da missão</h2>" +
        options
          .slice(0, 3)
          .map((id, i) =>
            button(
              "card" + i,
              badge([7, 14, 8, 4, 11, 5, 6, 9][id]) +
                "<span>" +
                cards[id][0] +
                "<small>" +
                cards[id][1] +
                "</small></span>",
              "upgrade",
            ),
          )
          .join(""),
      "modal",
    );
  }
}
preload(loading)
  .then(() => {
    title();
    requestAnimationFrame(frame);
  })
  .catch(() =>
    screen("Falha ao abrir o hangar. " + button("reload", "Recarregar")),
  );
panel.addEventListener("click", (e) => {
  if (e.target.dataset.id === "reload") location.reload();
});
