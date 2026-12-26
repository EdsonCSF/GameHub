import { attacks } from "./encounters.js?v=29";
import { colors } from "./data.js?v=29";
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
  if (m.mark) {
    const x = m.mark.x;
    c.fillStyle = "#ff541d35";
    c.fillRect(x - 43, 235, 86, 515);
    for (const side of [-1, 1])
      line(c, x + side * 43, 235, x + side * 43, 750, "#ff9149");
    circle(c, x, m.y, 8 + 26 * m.mark.left, "#ffbf60");
    line(c, x - 12, m.y, x + 12, m.y, "#ffb025", 2);
    line(c, x, m.y - 12, x, m.y + 12, "#ffb025", 2);
  }
  const e = m.event;
  if (!e) return;
  const warn = e.age < 0;
  for (const x of e.xs) {
    if ([0, 1, 4, 5, 11, 12, 14, 15].includes(e.kind)) {
      const w = [4, 14].includes(e.kind) ? 110 : e.kind === 12 ? 78 : 42;
      c.fillStyle = warn
        ? "#ff4d443d"
        : [4, 14].includes(e.kind)
          ? "#81eaff66"
          : "#ff88238a";
      c.fillRect(x - w / 2, 220, w, 530);
      line(c, x, 220, x, 750, warn ? "#ff5454" : "#fff9", warn ? 1 : 6);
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
  c.fillRect(65, 84, 290, 23);
  c.fillStyle = "#ffda73";
  c.font = "bold 15px system-ui";
  c.textAlign = "center";
  c.fillText(
    attacks[e.kind] + "  " + (warn ? Math.ceil(-e.age * 10) / 10 + " s" : "⚠"),
    210,
    101,
  );
  c.textAlign = "left";
}
export function projectiles(c, m, icons, cases) {
  c.save();
  c.globalCompositeOperation = "lighter";
  for (const s of [...m.shots, ...m.red]) {
    const { x, y, g } = s,
      col = colors[g] || "#ff3249";
    c.shadowColor = col;
    c.shadowBlur = 0;
    if (s.ice) {
      for (let i = 0; i < 3; i++) {
        const a = m.time * 3 + (i * Math.PI) / 3;
        line(
          c,
          x - 11 * Math.cos(a),
          y - 11 * Math.sin(a),
          x + 11 * Math.cos(a),
          y + 11 * Math.sin(a),
          "#85eaff",
          3,
        );
      }
    } else if (g === 6) {
      for (let i = 0; i < 3; i++) {
        const a = m.time * 4 + (i * Math.PI) / 3;
        line(
          c,
          x - 8 * Math.cos(a),
          y - 8 * Math.sin(a),
          x + 8 * Math.cos(a),
          y + 8 * Math.sin(a),
          col,
          2,
        );
      }
      line(c, x, y, x, y + 21, col, 2);
    } else if (g === 9) {
      circle(c, x, y, 5, col, true);
      line(c, x, y, x - s.vx * 0.032, y + 18, "orange", 3);
    } else if (g === 10) {
      line(c, x, y, x, y + 41, col, 6);
      for (let i = 0; i < 3; i++) circle(c, x, y + 11 * i, 6, "#ffc377");
    } else if (g === 4) {
      c.save();
      c.translate(x, y);
      c.rotate(Math.atan2(s.vx, -s.vy));
      line(c, 0, 3, 0, 15, "#ff8024", 4);
      line(c, 0, -6, 0, 4, "#f4ecdc", 5);
      line(c, -4, 6, 0, 0, "#ff8630");
      line(c, 4, 6, 0, 0, "#ff8630");
      c.restore();
    } else if (s.rock) {
      circle(c, x, y, 17, "#c07335", true);
      circle(c, x + 3, y, 10, "#372431", true);
    } else if ([2, 3, 8].includes(g)) {
      if (g === 3 || g === 8)
        for (let j = 0; j < (g === 3 ? 2 : 5); j++) {
          const a = m.time * 7 + j * (g === 3 ? Math.PI : 1.256);
          circle(
            c,
            x + 14 * Math.cos(a),
            y + 14 * Math.sin(a),
            g === 3 ? 4 : 2,
            col,
            true,
          );
        }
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
    if (o.grade != null) {
      const d = 51 + Math.sin(m.time * 5) * 3;
      c.save();
      c.globalCompositeOperation = "screen";
      circle(
        c,
        o.x,
        o.y,
        30 + Math.sin(m.time * 5) * 4,
        ["#f0faff", "#51dbff", "#eb7aff", "#ffc748"][o.grade],
      );
      c.drawImage(
        cases,
        o.grade * 200,
        32,
        200,
        200,
        o.x - d / 2,
        o.y - d / 2,
        d,
        d,
      );
      c.restore();
      continue;
    }
    const n = o.item || 0,
      d = 29 + Math.sin(m.time * 6) * 2;
    c.drawImage(icons, n * 144, 432, 144, 144, o.x - d / 2, o.y - d / 2, d, d);
  }
}
