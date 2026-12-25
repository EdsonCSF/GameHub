import { wake, propulsion, impacts, destruction } from "./spectacle.js";
import { hardpoints } from "./rig.js";
import { instruments } from "./instruments.js";
import { circle, line, hazards, projectiles } from "./effects.js?v=23";
import { colors, bosses, missions } from "./data.js";
const art = {};
export async function preload() {
  await Promise.all(
    ["s", "e", "b", "sectors", "drones", "faces", "cannons", "fire"].map(
      async (id) => {
        const img = (art[id] = new Image());
        img.src = "art/" + id + ".webp";
        await img.decode();
      },
    ),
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
  if (b && !(m.end === "loss" && m.outro)) {
    if (!(m.end === "win" && m.outro >= 0.82)) ship("b", m.z, b.x, b.y, b.size);
    if (!m.outro && b.fire < 0.42) {
      const n = 1 - b.fire / 0.42;
      for (const i of [-1, 0, 1]) {
        if (i !== 0 && b.wings[(i + 1) / 2] <= 0) continue;
        const x = b.x + i * b.size * 0.25,
          y = b.y + (i ? 18 : 30);
        circle(c, x, y, 13 - 7 * n, "#ff593d");
        circle(c, x, y, 2 + n * 5, "#ffdd96", true);
      }
    }
    if (!m.outro)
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
      m.x + m.droneX - 16,
      m.y + m.droneY - 16,
      32,
      32,
    );
  }
  if (!m.outro) projectiles(c, m);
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
  let notice =
    b && t < 1.5
      ? (m.mode === 5 ? "CHEFE • " : "ELITE • ") + bosses[m.z]
      : m.overdrive > 0
        ? "SOBRECARGA • " + m.overdrive.toFixed(1) + " s"
        : null;
  if (notice) {
    c.fillStyle = "#030d22e8";
    c.fillRect(55, 264, 310, 35);
    rect(55, 264, 310, 2, b && t < 1.5 ? "#ff5349" : "#c475ff");
    c.textAlign = "center";
    label(notice, 210, 286);
    c.textAlign = "left";
  }
}
