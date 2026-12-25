import { instruments } from "./instruments.js";
import { circle, line, hazards, projectiles, finale } from "./effects.js?v=22";
import { colors, bosses, missions } from "./data.js";
const art = {};
export async function preload() {
  await Promise.all(
    ["s", "e", "b", "sectors", "drones", "faces"].map(async (id) => {
      const img = (art[id] = new Image());
      img.src = "art/" + id + ".webp";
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
    const big = type === "b",
      cols = big ? 2 : 3,
      a = big ? 360 : 160,
      h = big ? 166 : 160;
    c.drawImage(
      art[type],
      (i % cols) * a,
      Math.floor(i / cols) * h,
      a,
      h,
      x - w / 2,
      y - (w * h) / a / 2,
      w,
      (w * h) / a,
    );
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
  if (m.flash > 0)
    c.translate(
      Math.sin(t * 88) * m.flash * 12,
      Math.cos(t * 77) * m.flash * 11,
    );
  if (m.outro) {
    const o = m.end === "loss" ? m : b;
    if (o) {
      c.translate(o.x, o.y);
      const k = 1 + 0.22 * Math.min(1, m.outro * 2);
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
  if (b) {
    if (!(m.end === "win" && m.outro > 0.92)) ship("b", m.z, b.x, b.y, b.size);
    b.wings.forEach((v, i) => {
      const x = b.x + (i - 0.5) * b.size * 0.5;
      if (v > 0) bar(x - 20, b.y + 28, 40, v / (b.max * 0.13), "orange");
      else if (!m.outro) {
        circle(c, x, b.y, 16, "#2b1c20ee", true);
        for (let j = 0; j < 9; j++) {
          const age = (j / 9 + t * 1.8) % 1;
          circle(
            c,
            x + Math.sin(j * 4) * 8,
            b.y - age * 34,
            3 + age * 5,
            age > 0.48 ? "#54536699" : "#ff992aaa",
            true,
          );
        }
      }
    });
  }
  hazards(c, m);
  for (const e of m.enemies) {
    if (e.link)
      line(c, e.x, e.y, e.link.x, e.link.y, e.id === 5 ? "#77ff82" : "cyan");
    c.globalAlpha = e.cloaked ? 0.28 : 1;
    ship("e", e.id, e.x, e.y, e.id === 4 ? 75 : 56);
    if (e.hp < e.limit) bar(e.x - 16, e.y - 29, 32, e.hp / e.limit, "#ff704c");
    c.globalAlpha = 1;
    if (e.guard > t || e.slow > t) circle(c, e.x, e.y, 26, "cyan");
  }
  if (!(m.end === "loss" && m.outro > 0.6)) {
    const col = ["cyan", "#ff9839", "#a684ff", "gold"][m.p.motor];
    for (let i of [-1, 1])
      line(
        c,
        m.x + i * 7,
        m.y + 15,
        m.x + i * 7,
        m.y + 32 + Math.sin(t * 34) * 5,
        col,
        3,
      );
    c.save();
    c.translate(m.x, m.y);
    c.rotate(Math.max(-0.24, Math.min(0.24, (m.target.x - m.x) * 0.004)));
    c.globalAlpha = m.inv > 0 ? 0.6 + 0.3 * Math.sin(t * 28) : 1;
    ship("s", m.p.ship, 0, 0, 70);
    c.restore();
    if (m.shield > 0) {
      const tint = ["#42eeff", "#00ccff", "#ffb648", "#db8eff"][m.p.shield];
      circle(c, m.x, m.y, 37, tint + "18", true);
      circle(c, m.x, m.y, 37, tint + "77");
      for (let j = 0; j < 4; j++) {
        let a = t * 1.7 + (j * Math.PI) / 2;
        c.strokeStyle = tint;
        c.lineWidth = 2;
        c.beginPath();
        c.arc(m.x, m.y, 37, a, a + (0.88 * m.shield) / m.capacity);
        c.stroke();
        c.lineWidth = 1;
      }
    }
    c.drawImage(
      art.drones,
      96 * m.p.drone,
      0,
      96,
      96,
      m.x + (m.x > 350 ? -62 : 31),
      m.y - 14 + Math.sin(t * 4) * 8,
      32,
      32,
    );
  }
  projectiles(c, m);
  for (const f of m.fx) rect(f.x, f.y, f.t * 9, 3, f.color);
  finale(c, m);
  c.restore();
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
}
