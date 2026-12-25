import { bosses, missions, level, guns } from "./data.js?v=25";
export function instruments(c, m, art) {
  const b = m.boss,
    t = m.time;
  function box(x, y, w, h, color) {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  }
  function text(s, x, y, sz = 12, col = "#e5f6ff") {
    c.fillStyle = col;
    c.font = "bold " + sz + "px Arial,sans-serif";
    c.fillText(s, x, y, x === 12 ? 45 : x === 61 ? 232 : 420 - x);
  }
  function gauge(x, y, w, h, f, col, steps = 0) {
    box(x - 1, y - 1, w + 2, h + 2, "#405974");
    box(x, y, w, h, "#091326");
    const len = w * Math.max(0, Math.min(1, f));
    box(x, y, len, h, col);
    box(x, y, len, 2, "#ffffff77");
    for (let i = 1; i < steps; i++)
      box(x + (i * w) / steps, y, 2, h, "#061824");
  }
  const g = c.createLinearGradient(0, 0, 0, 61);
  g.addColorStop(0, "#122844");
  g.addColorStop(1, "#030c1cf2");
  box(0, 0, 420, 59, g);
  box(0, 58, 420, 1, "#5892bc");
  text(
    m.endless ? "∞" : "F" + String(m.n).padStart(2, "0"),
    12,
    23,
    19,
    "#ffbd50",
  );
  text(
    m.endless
      ? "Onda " + (m.wave + 1)
      : b
        ? (m.mode === 2 ? "Elite • " : "") + bosses[m.z]
        : missions[m.mode],
    61,
    22,
    15,
  );
  text(
    b
      ? Math.max(0, Math.ceil((b.hp / b.max) * 100)) + "%"
      : (m.endless ? Math.floor(t) : Math.max(0, Math.ceil(m.duration - t))) +
          " s",
    302,
    22,
    14,
  );
  gauge(
    12,
    32,
    340,
    7,
    b ? b.hp / b.max : m.endless ? (t % 25) / 25 : t / m.duration,
    b ? "#ff485b" : "#28dcfa",
    b ? 3 : 0,
  );
  text(
    "Rival LV " +
      m.lv +
      "   •   Abates " +
      m.kills +
      "   •   Série " +
      m.streak,
    13,
    53,
    11,
  );
  text(
    m.mode === 3 ? "Base " + m.base + "%" : "Coleta  +" + m.salvage,
    265,
    53,
    11,
    "#ffd26a",
  );
  box(0, 620, 420, 130, "#061328");
  box(0, 620, 420, 2, "#355977");
  c.drawImage(
    art.faces,
    (m.p.pilot % 4) * 105,
    Math.floor(m.p.pilot / 4) * 105,
    105,
    105,
    7,
    629,
    42,
    42,
  );
  text(
    "CASCO  " + Math.max(0, Math.ceil(m.hp)) + " / " + m.max,
    57,
    640,
    12,
    "#83ffbd",
  );
  text(
    (m.shield < m.capacity
      ? t - m.lastDamage > 3.5
        ? "CARGA ↑  "
        : "PAUSA " + Math.ceil(3.5 - t + m.lastDamage) + "s  "
      : "ESCUDO  ") +
      Math.round(m.shield) +
      " / " +
      m.capacity,
    238,
    640,
    12,
    "#69ddff",
  );
  gauge(57, 646, 168, 9, m.hp / m.max, "#2ddd86", 10);
  gauge(238, 646, 168, 9, m.shield / m.capacity, "#19c9ff", 10);
  text("LV " + level(m.p) + "   /   " + guns[m.p.gun], 57, 671);
  text("Carta", 236, 671, 11, "#d1a8ff");
  gauge(
    274,
    664,
    132,
    5,
    (t - (m.card ? 10 + 14 * (m.card - 1) : 0)) / (m.card ? 14 : 10),
    "#ba72ff",
  );
}
