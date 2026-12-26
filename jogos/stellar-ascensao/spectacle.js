import { colors } from "./data.js?v=28";
import { mounts, burn, muzzle } from "./rig.js?v=28";
import { line, circle } from "./effects.js?v=28";

function glow(c, x, y, r, tint) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, "#ffffff");
  g.addColorStop(0.18, tint);
  g.addColorStop(1, tint + "00");
  c.fillStyle = g;
  c.fillRect(x - r, y - r, 2 * r, 2 * r);
}
function fire(c, img, x, y, width, age) {
  if (age < 0 || age >= 1) return;
  const f = Math.floor(age * 16);
  c.save();
  c.globalCompositeOperation = "lighter";
  c.drawImage(
    img,
    (f % 4) * 224 + 4,
    Math.floor(f / 4) * 224 + 4,
    216,
    216,
    x - width / 2,
    y - width / 2,
    width,
    width,
  );
  c.restore();
}
function fragments(c, art, type, id, x, y, size, t) {
  if (t < 0 || t > 1.6) return;
  const boss = type === "b" || type === "rivals",
    cols = boss ? 2 : 3,
    w = boss ? 360 : 160,
    h = boss ? 166 : 160;
  c.save();
  c.globalAlpha = Math.min(1, (1.6 - t) * 1.7);
  for (let i = 0; i < 16; i++) {
    const dx = (i % 4) - 1.5,
      dy = Math.floor(i / 4) - 1.5;
    const scale =
      size * (0.25 + Math.log1p(t * 4) * (0.18 + 0.17 * Math.sin(i * 7) ** 2));
    const d = (size * 0.25) / (1 + t * 2);
    c.save();
    c.translate(x + dx * scale, y + (dy * scale * h) / w + 35 * t * t);
    c.rotate(Math.sin(i * 14) * t * 8);
    c.drawImage(
      art[type],
      ((id % cols) + (i % 4) * 0.25) * w,
      (Math.floor(id / cols) + Math.floor(i / 4) * 0.25) * h,
      w / 4,
      h / 4,
      -d / 2,
      (-d * h) / w / 2,
      d,
      (d * h) / w,
    );
    c.restore();
  }
  c.restore();
}
export function propulsion(c, m) {
  const [, , nx, ny] = mounts[m.p.ship],
    t = m.time,
    col = burn[m.p.motor];
  c.save();
  c.globalCompositeOperation = "lighter";
  for (const side of nx ? [-1, 1] : [0]) {
    const x = nx * 70 * side,
      y = ny * 70;
    const length = 19 + Math.sin(t * 47 + side) * 4 + Math.abs(m.bank) * 23;
    const gradient = c.createLinearGradient(x, y, x, y + length);
    gradient.addColorStop(0, "#fff");
    gradient.addColorStop(0.32, col);
    gradient.addColorStop(1, col + "00");
    c.fillStyle = gradient;
    c.beginPath();
    c.moveTo(x - 4, y);
    c.lineTo(x + 4, y);
    c.lineTo(x, y + length);
    c.fill();
    glow(c, x, y, 9, col);
  }
  c.restore();
}
export function wake(c, m, art) {
  const dash = m.events.find(
    (e) => e.type === "dash" && m.time - e.born < 0.28,
  );
  if (dash) {
    c.save();
    for (let i = 1; i < 6; i++) {
      c.globalAlpha = ((0.28 - m.time + dash.born) * i) / 6;
      c.drawImage(
        art.s,
        (m.p.ship % 3) * 160,
        Math.floor(m.p.ship / 3) * 160,
        160,
        160,
        dash.x + ((m.x - dash.x) * i) / 6 - 35,
        dash.y + ((m.y - dash.y) * i) / 6 - 35,
        70,
        70,
      );
    }
    c.restore();
  }
  if (m.overdrive > 0) {
    c.save();
    c.globalAlpha = 0.65;
    circle(c, m.x, m.y, 41 + Math.sin(m.time * 13) * 2, "#ed9dff");
    c.restore();
  }
}
export function impacts(c, m, art) {
  const time = m.time + (m.outro || 0);
  c.save();
  c.globalCompositeOperation = "lighter";
  for (const side of [-1, 1]) {
    const loc = muzzle(m, side),
      radius = 12 * (1 - (time - m.lastShot[side]) / 0.085);
    if (radius > 0) glow(c, loc.x, loc.y, radius, colors[m.p.gun]);
  }
  c.restore();
  for (const e of m.events) {
    const t = time - e.born,
      { x, y, g, type } = e,
      col = colors[g];
    if (type === "spark" && t < 0.2) {
      c.save();
      c.globalCompositeOperation = "lighter";
      c.globalAlpha = 1 - t * 5;
      glow(c, x, y, 14 + 45 * t, col);
      for (let j = 0; j < 6; j++) {
        const a = j * 1.047 + e.born,
          l = 8 + 120 * t;
        line(
          c,
          x + Math.cos(a) * l * 0.45,
          y + Math.sin(a) * l * 0.45,
          x + Math.cos(a) * l,
          y + Math.sin(a) * l,
          col,
        );
      }
      c.restore();
    }
    if (type === "wing" || type === "kill") {
      const size = type === "wing" ? 155 : 106;
      if (type === "kill" && t < 1.46)
        fragments(c, art, "e", e.id, x, y, 53, t * 1.07);
      fire(c, art.fire, x, y, size, t / 1.52);
      if (t < 0.32) {
        c.save();
        c.globalAlpha = 1 - t / 0.32;
        circle(c, x, y, 3 + t * 180, col);
        c.restore();
      }
    }
    if (type === "break" && t < 0.5) {
      c.save();
      c.globalAlpha = 1 - t * 2;
      for (let i = 0; i < 18; i++) {
        let a = i * 0.35,
          d = 38 + t * (70 + i * 3);
        line(
          c,
          x + Math.cos(a) * d,
          y + Math.sin(a) * d,
          x + Math.cos(a + 0.12) * d,
          y + Math.sin(a + 0.12) * d,
          "#74efff",
          3,
        );
      }
      c.restore();
    }
    if (type === "blast") fire(c, art.fire, x, y, 235, t);
    if (type === "pulse" && t < 0.55) {
      c.save();
      c.globalAlpha = 1 - t / 0.55;
      c.globalCompositeOperation = "lighter";
      for (const dx of [-20, 0, 20])
        line(c, x + dx, y, x + dx, 50, "#ce63ff", 15);
      c.restore();
    }
  }
}
export function destruction(c, m, art) {
  const t = m.outro;
  if (!t) return;
  const won = m.end === "win",
    obj = won ? m.boss : m;
  if (!obj) return;
  const { x, y } = obj,
    size = won ? obj.size : 76,
    delay = won ? 1.2 : 0.58;
  const tint = won ? colors[m.lastGun] : "#ff572a";
  for (let j = 0; j < (won ? 7 : 3); j++) {
    const a = t - j * 0.19;
    fire(
      c,
      art.fire,
      x + Math.sin(j * 8) * size * 0.36,
      y + Math.cos(j * 4) * size * 0.11,
      size * 0.54 + 40,
      a / 1.54,
    );
  }
  const age = t - delay;
  if (age > 0) {
    for (let i = 0; i < (won ? 9 : 5); i++) {
      const a = i * 2.4,
        dt = age - i * 0.14;
      if (dt > 0)
        fire(
          c,
          art.fire,
          x + Math.cos(a) * (size * 0.27 + dt * 20),
          y + Math.sin(a) * (size * 0.18 + dt * 27),
          size * 0.41 + 53,
          dt / 1.8,
        );
    }
  }
  if (age < 0) return;
  fragments(
    c,
    art,
    won ? (m.bossId >= 10 ? "rivals" : "b") : "s",
    won ? m.z : m.p.ship,
    x,
    y,
    size,
    age * 0.55,
  );
  fire(c, art.fire, x, y, size * 1.32 + 70, age / (won ? 3.12 : 2.66));
  c.save();
  c.globalCompositeOperation = "lighter";
  c.globalAlpha = Math.max(0, 1 - age / 1.9);
  glow(c, x, y, 55 + size * 0.29, tint);
  for (let i = 0; i < 50; i++) {
    const a = i * 2.4,
      d = age * (100 + (i % 9) * 30);
    line(
      c,
      x + Math.cos(a) * d,
      y + Math.sin(a) * d,
      x + Math.cos(a) * (d + 12),
      y + Math.sin(a) * (d + 12),
      i % 2 ? tint : "#ffae44",
    );
  }
  circle(c, x, y, 15 + age * 166, tint);
  c.restore();
}
