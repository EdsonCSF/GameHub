import { attacks } from "./encounters.js";
import { colors } from "./data.js";
export function circle(c, x, y, r, color, solid = false) {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  if (solid) {
    c.fillStyle = color;
    c.fill();
  } else {
    c.strokeStyle = color;
    c.stroke();
  }
}
export function line(c, x, y, a, b, color, width = 2) {
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(a, b);
  c.strokeStyle = color;
  c.lineWidth = width;
  c.stroke();
  c.lineWidth = 1;
}
export function hazards(c, m) {
  const e = m.event;
  if (!e) return;
  const warn = e.age < 0;
  for (const x of e.xs) {
    if ([0, 1, 4, 5].includes(e.kind)) {
      const w = e.kind === 4 ? 110 : 42;
      c.fillStyle = warn
        ? "#ff4d443d"
        : e.kind === 4
          ? "#81eaff66"
          : "#ff88238a";
      c.fillRect(x - w / 2, 64, w, 584);
      line(c, x, 64, x, 648, warn ? "#ff5454" : "#fff9", warn ? 1 : 6);
    } else
      circle(
        c,
        x,
        e.kind === 8 ? 465 : 145,
        38 + 12 * Math.sin(m.time * 10),
        "#b778ff",
      );
  }
  c.fillStyle = "#200423ee";
  c.fillRect(65, 58, 290, 26);
  c.fillStyle = "#ffda73";
  c.font = "bold 15px system-ui";
  c.textAlign = "center";
  c.fillText(
    attacks[m.z] + "  " + (warn ? Math.ceil(-e.age * 10) / 10 + " s" : "⚠"),
    210,
    77,
  );
  c.textAlign = "left";
}
export function projectiles(c, m) {
  c.save();
  c.globalCompositeOperation = "lighter";
  for (const s of [...m.shots, ...m.red]) {
    const { x, y, g } = s,
      col = colors[g] || "#ff3249";
    c.shadowColor = col;
    c.shadowBlur = 0;
    if (s.rock) {
      circle(c, x, y, 17, "#c07335", true);
      circle(c, x + 3, y, 10, "#372431", true);
    } else if ([2, 3, 8].includes(g)) {
      circle(c, x, y, 10, col);
      circle(c, x, y, 6, col, true);
      circle(c, x, y, 14 + 3 * Math.sin(m.time * 24), col);
    } else if (g === 11) {
      for (let j = 0; j < 3; j++)
        line(
          c,
          x,
          y,
          x + Math.cos(j * 2.094 + m.time * 19) * 16,
          y + Math.sin(j * 2.094 + m.time * 19) * 16,
          col,
          5,
        );
    } else if (g === 5) {
      for (let j = 0; j < 4; j++)
        line(
          c,
          x + (j % 2) * 6,
          y + j * 7,
          x + ((j + 1) % 2) * 6,
          y + j * 7 + 7,
          col,
        );
    } else {
      const h = g === 1 ? 48 : g === 10 ? 40 : g === 4 ? 24 : g === 7 ? 30 : 12;
      c.globalAlpha = 0.26;
      line(c, x, y, x, y + h, col, 11);
      c.globalAlpha = 1;
      line(c, x, y, x, y + h, col, g === 4 ? 8 : 5);
      line(c, x, y, x, y + h * 0.8, "white", 2);
      if (g === 6 || g === 4)
        for (const d of [-1, 1]) line(c, x, y, x + d * 6, y + 12, col, 3);
    }
  }
  c.restore();
  for (const l of m.chain) line(c, l.x, l.y, l.a, l.b, "#aeffff", 4);
  for (const r of m.rings) circle(c, r.x, r.y, r.t * r.r * 2, "#ffc46a");
  for (const o of m.loot) {
    circle(c, o.x, o.y, 11, o.heal ? "#156" : "#c78012", true);
    c.fillStyle = "white";
    c.fillText(o.heal ? "+" : "$", o.x - 4, o.y + 5);
  }
}
export function finale(c, m) {
  const t = m.outro || 0;
  if (!t) return;
  const obj = m.end === "loss" ? m : m.boss;
  if (!obj) return;
  const radius = obj.size ? 135 : 55;
  c.save();
  c.translate(obj.x, obj.y);
  for (let i = 0; i < 46; i++) {
    const d = t * radius * (0.4 + (i % 7) * 0.25),
      x = Math.cos(i * 7) * d,
      y = Math.sin(i * 7) * d;
    c.fillStyle = i % 2 ? "#ff9334" : "#bad0df";
    c.fillRect(x, y, 4 + (i % 9), 5);
  }
  c.globalCompositeOperation = "lighter";
  for (let i = 0; i < 9; i++) {
    const age = t - i * 0.14;
    if (age < 0 || age > 0.8) continue;
    const x = Math.sin(i * 5) * radius * 0.67,
      y = Math.cos(i * 3) * radius * 0.23;
    c.globalAlpha = 1 - age / 0.8;
    circle(c, x, y, radius * age, "#ff5316", true);
    circle(c, x, y, radius * age * 0.55, "#ffeb87", true);
    circle(c, x, y, radius * age * 1.4, "#fff");
  }
  c.restore();
}
