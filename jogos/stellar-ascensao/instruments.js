import { bosses, missions, level, pilots } from "./data.js?v=28";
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
    c.fillText(s, x, y, 420 - x);
  }
  function gauge(x, y, w, h, f, col, steps = 0,lag=0) {
    box(x - 1, y - 1, w + 2, h + 2, "#405974");
    box(x, y, w, h, "#091326");
    const len = w * Math.max(0, Math.min(1, f));
    if(lag>f)box(x,y,w*Math.min(1,lag),h,"#ffe5ac");
    box(x, y, len, h, col);
    box(x, y, len, 2, "#ffffff77");
    for (let i = 1; i < steps; i++)
      box(x + (i * w) / steps, y, 2, h, "#061824");
  }
  const g = c.createLinearGradient(0, 0, 360, 0);
  g.addColorStop(0, "#073859");
  g.addColorStop(0.51, "#050c20");
  g.addColorStop(1, "#461529");
  box(0, 0, 420, 84, g);
  box(0, 82, 420, 2, "#5186ab");
  c.drawImage(
    art.faces,
    (m.p.pilot % 4) * 105,
    Math.floor(m.p.pilot / 4) * 105,
    105,
    105,
    5,
    7,
    39,
    39,
  );
  const label = (s, x, y, w, color, size = 12) => {
    c.fillStyle = color;
    c.font = "bold " + size + "px Arial";
    c.fillText(s, x, y, w);
  };
  label(pilots[m.p.pilot] + " • LV " + level(m.p), 49, 16, 112, "#d8fbff", 14);
  label(
    "CASCO " + Math.max(0, Math.ceil(m.hp)) + "/" + m.max,
    49,
    30,
    112,
    "#80ffc1",
  );
  gauge(49, 35, 113, 7, m.hp / m.max, "#22dd96", 6,m.lagHp/m.max);
  label(
    "ESC " + Math.ceil(m.shield) + "/" + m.capacity,
    6,
    60,
    94,
    "#8eeeff",
    11,
  );
  gauge(98, 53, 64, 6, m.shield / m.capacity, "#27cfff");
  text("VS", 171, 35, 19, "#ffc553");
  label(
    b
      ? bosses[m.bossId]
      : m.endless
        ? "Onda " + (1 + (m.wave || 0))
        : missions[m.mode],
    205,
    16,
    151,
    "#ffe8da",
    14,
  );
  label(
    "LV " +
      m.lv +
      "   " +
      (b
        ? Math.max(0, Math.ceil((100 * b.hp) / b.max)) + "%"
        : Math.ceil(m.endless ? t : m.duration - t) + " s"),
    205,
    30,
    145,
    "#ffb59b",
  );
  gauge(
    205,
    35,
    149,
    7,
    b ? b.hp / b.max : m.endless ? (t % 25) / 25 : t / m.duration,
    "#ff4b5d",
    5,b?m.lagBoss/b.max:0,
  );
  label(
    m.mode === 3 ? "BASE " + m.base + "%" : "ABATES " + m.kills,
    205,
    60,
    82,
    "#ffdaa1",
  );
  label(m.streak>=3?"×"+m.streak+" +"+Math.min(20,4*Math.floor(m.streak/3))+"%":"SÉRIE " + m.streak, 290, 60, 68, "#ffdaa1");
  label(m.endless ? "∞" : "F" + m.n, 6, 77, 50, "#ffcf71", 14);
  label("CARTA", 60, 76, 43, "#dbb4ff", 11);
  gauge(
    104,
    70,
    78,
    5,
    (t - (m.card ? 10 + 14 * (m.card - 1) : 0)) / (m.card ? 14 : 10),
    "#bb88ff",
  );
  label("COLETA +" + m.salvage, 204, 77, 106, "#ffd369", 11);
  label("CAIXAS " + m.cargo.length, 323, 77, 93, "#7efffc");
}
