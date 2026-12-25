import { sprite } from "./animation.js?v=25";
import { environment, flagship, announcement } from "./theater.js?v=25";
import { shield } from "./support.js?v=25";
import { wake, propulsion, impacts, destruction } from "./spectacle.js?v=25";
import { hardpoints } from "./rig.js?v=25";
import { instruments } from "./instruments.js?v=25";
import { circle, line, hazards, projectiles } from "./effects.js?v=25";
import { colors, bosses, missions } from "./data.js?v=25";
const art = {};
export async function preload() {
  await Promise.all(
    [
      "s",
      "e",
      "b",
      "sectors",
      "drones",
      "faces",
      "cannons",
      "fire",
      "icons",
    ].map(async (id) => {
      const img = (art[id] = new Image());
      img.src =
        "art/" + ({ b: "boss", s: "flight", e: "hostile" }[id] || id) + ".webp";
      await img.decode();
    }),
  );
}
export function render(c, m) {
  const t = m.time,
    b = m.boss;
  function rect(x, y, w, h, color) {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
  }
  function bar(x, y, w, n, col) {
    rect(x, y, w, 6, "#243755");
    rect(x, y, w * Math.max(0, n), 6, col);
  }
  function label(s, x, y) {
    c.fillStyle = "white";
    c.font = "italic bold 13px sans-serif";
    c.fillText(s, x, y);
  }
  function ship(type, i, x, y, w) {
    const [src, u, v] = sprite(art, type, i, t);
    c.drawImage(src, u, v, 160, 160, x - w / 2, y - w / 2, w, w);
  }
  rect(0, 0, 420, 750, "#03091c");
  c.drawImage(
    art.sectors,
    396 * (m.z % 2) + 5,
    396 * Math.floor(m.z / 2) + 5,
    386,
    386,
    -15 + Math.sin(t * 0.22) * 15,
    -40 + Math.sin(t * 0.18) * 22,
    450,
    702,
  );
  rect(0, 0, 420, 654, "#00081b63");
  c.save();
  environment(c, m);
  if (m.intro > 0) {
    c.restore();
    announcement(c, m, art);
    return;
  }
  if (m.flash > 0)
    c.translate(
      Math.sin(t * 88) * m.flash * 12,
      Math.cos(t * 77) * m.flash * 11,
    );
  if (m.outro) {
    const o = m.end === "loss" ? m : b;
    if (o) {
      const focus = Math.min(1, m.outro * 1.7) ** 2;
      c.translate(o.x + (210 - o.x) * focus, o.y + (301 - o.y) * focus);
      const k = 1 + (o.size ? 0.12 : 0.34) * focus;
      c.scale(k, k);
      c.translate(-o.x, -o.y);
    }
  }
  for (let i = 0; i < 125; i++)
    rect(
      (i * 157) % 420,
      (i * 73 + t * (18 + (i % 4) * 20)) % 650,
      1,
      1 + (i % 3),
      "#94dfff99",
    );
  if (
    b &&
    !(m.end === "loss" && m.outro) &&
    !(m.end === "win" && m.outro >= 0.82)
  )
    flagship(c, m, art);
  if (!m.outro) hazards(c, m);
  if (m.outro) c.globalAlpha = Math.max(0, 1 - 3 * m.outro);
  for (const e of m.outro ? [] : m.enemies) {
    if (e.link)
      line(c, e.x, e.y, e.link.x, e.link.y, e.id === 5 ? "#77ff82" : "cyan");
    c.globalAlpha = e.cloaked ? 0.28 : 1;
    c.save();
    c.translate(e.x, e.y);
    c.rotate(-0.15 * Math.cos(e.y * 0.014));
    ship("e", e.id, 0, 0, e.id === 4 ? 75 : 56);
    if (e.lit > t) {
      c.globalCompositeOperation = "lighter";
      c.globalAlpha = 0.52;
      ship("e", e.id, 0, 0, e.id === 4 ? 75 : 56);
    }
    c.restore();
    if (e.hp < e.limit) bar(e.x - 16, e.y - 29, 32, e.hp / e.limit, "#ff704c");
    c.globalAlpha = 1;
    if (e.guard > t || e.slow > t) circle(c, e.x, e.y, 26, "cyan");
  }
  c.globalAlpha = 1;
  wake(c, m, art);
  if (m.rush) {
    c.save();
    c.globalCompositeOperation = "lighter";
    line(c, m.x, m.rush.y, m.x, m.y, "#33baff47", 34);
    line(c, m.x, m.rush.y, m.x, m.y, "#95efff", 4);
    for (const side of [-1, 1])
      line(c, m.x, m.y - 48, m.x + side * 37, m.y + 12, "cyan", 4);
    c.restore();
  }
  if (
    !(m.end === "loss" && m.outro >= 0.37) &&
    !(m.end === "win" && m.outro > 0.25)
  ) {
    c.save();
    c.translate(m.x, m.y);
    c.rotate(m.bank);
    propulsion(c, m);
    c.globalAlpha = m.inv > 0 ? 0.6 + 0.3 * Math.sin(t * 28) : 1;
    ship("s", m.p.ship, 0, 0, 70);
    hardpoints(c, m, art.cannons);
    c.restore();
    shield(c, m, art.icons);
    if (m.drone.link)
      line(
        c,
        m.drone.x,
        m.drone.y,
        m.drone.link.x,
        m.drone.link.y,
        m.p.drone === 1 ? "#66ffad" : "#ffca51",
        2,
      );
    c.drawImage(
      art.drones,
      96 * m.p.drone,
      0,
      96,
      96,
      m.drone.x - 16,
      m.drone.y - 16,
      32,
      32,
    );
  }
  if (!m.outro) projectiles(c, m, art.icons);
  if (!m.outro) for (const f of m.fx) rect(f.x, f.y, f.t * 9, 3, f.color);
  impacts(c, m, art);
  destruction(c, m, art);
  c.restore();
  if (!m.outro)
    for (const h of m.hits) {
      c.font = "bold 14px Arial";
      c.fillStyle = "#ffe68f";
      c.fillText(h.value, h.x + 9, h.y - 40 + h.t * 56);
    }
  if (m.flash > 0) {
    c.strokeStyle = "#ff5858aa";
    c.lineWidth = m.flash * 26;
    c.strokeRect(0, 0, 420, 630);
    c.lineWidth = 1;
  }
  instruments(c, m, art);
  if (m.outro) return;
  const notice =
    m.overdrive > 0 ? "SOBRECARGA • " + m.overdrive.toFixed(1) + " s" : null;
  if (notice) {
    c.fillStyle = "#030d22e8";
    c.fillRect(55, 264, 310, 35);
    rect(55, 264, 310, 2, b && t < 1.5 ? "#ff5349" : "#c475ff");
    c.textAlign = "center";
    label(notice, 210, 286);
    c.textAlign = "left";
  }
}
