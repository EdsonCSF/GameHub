import { sprite } from "./animation.js?v=29";
import { bosses } from "./data.js?v=29";
import { attacks } from "./encounters.js?v=29";
import { line, circle } from "./effects.js?v=29";
const palette = [
  "#42ddff",
  "#ff983b",
  "#ff344c",
  "#ff834c",
  "#77eeff",
  "#ffc344",
  "#e9ac34",
  "#ff9232",
  "#c775ff",
  "#a666ff",
];
export function environment(c, m) {
  const z = m.z,
    t = m.time;
  c.save();
  for (let i = 0; i < 24; i++) {
    const x = (i * 193 + 33 + Math.sin(t * 0.26 + i) * 34 + 420) % 420,
      y = ((i * 151 + t * (9 + (i % 4) * 6)) % 730) - 44;
    const r = 3 + (i % 6);
    c.save();
    c.translate(x, y);
    c.globalAlpha = 0.3 + (i % 3) * 0.1;
    switch (z) {
      case 0:
        if (i % 6 === 0) {
          c.rotate(0.3);
          line(c, -16, 0, 16, 0, "#5493b4", 5);
          line(c, 0, -6, 0, 6, "#fff", 5);
          circle(c, 0, 5, 2, "#ef6053", true);
        }
        break;
      case 1:
      case 3:
      case 7:
        c.rotate(t * 0.24 + i);
        if (z === 1) {
          c.beginPath();
          for (let j = 0; j < 8; j++) {
            let a = j * 0.785,
              k = r * (1.2 + 0.38 * Math.sin(i + j * 2));
            c.lineTo(Math.cos(a) * k, Math.sin(a) * k);
          }
          c.closePath();
          c.fillStyle = "#766a63";
          c.fill();
          c.strokeStyle = "#b19a78";
          c.stroke();
          circle(c, -2, 0, r * 0.54, "#393645", true);
        } else {
          line(c, -r, -r, r, r, z === 3 ? "#917772" : "#417590", 5);
          line(c, -r, 0, r, 0, "#9eb7c1");
          if (z === 7) circle(c, r, r, 2, "orange", true);
        }
        break;
      case 2:
      case 5:
        c.globalCompositeOperation = "lighter";
        line(c, 0, 0, 8, -r * 2, z === 2 ? "#ff5060" : "#ffb13f", 1);
        if (i % 5 === 0)
          circle(
            c,
            0,
            0,
            r * 2 + Math.sin(t + i) * 4,
            z === 5 ? "#ff791a29" : "#ed205620",
            true,
          );
        break;
      case 4:
        c.rotate(t + i);
        for (let a = 0; a < 3; a++) {
          c.rotate(Math.PI / 3);
          line(c, -r, 0, r, 0, "#8ceeff", 1);
        }
        break;
      case 6:
        circle(c, 0, 0, r + Math.sin(t * 2 + i) * 2, "#f2b04a");
        circle(c, 0, 0, 2, "#fa4", true);
        break;
      case 8:
      case 9:
        c.restore();
        c.save();
        c.translate(210, 310);
        c.rotate(t * 0.28 + i * 21);
        c.beginPath();
        c.arc(0, 0, 48 + i * 13, 0, 0.16);
        c.strokeStyle = z === 8 ? "#faac775e" : "#c285ff69";
        c.stroke();
    }
    c.restore();
  }
  c.restore();
}
export function flagship(c, m, art) {
  const b = m.boss,
    z = m.z,
    t = m.time,
    w = b.size,
    h = (w * 166) / 360,
    col = palette[z];
  const [sheet, srcX, srcY] = sprite(
    art,
    m.bossId >= 10 ? "rivals" : "b",
    z,
    t,
  );
  c.save();
  c.translate(b.x, b.y);
  const border = [0.2, 0.21, 0.17, 0.24, 0.21, 0.17, 0.21, 0.23, 0.22, 0.2][z];
  function slice(a, f) {
    c.drawImage(
      sheet,
      srcX + 360 * a,
      srcY,
      360 * f,
      166,
      (a - 0.5) * w,
      -h / 2,
      w * f,
      h,
    );
  }
  slice(0.5 - border, 2 * border);
  for (const side of [-1, 1]) {
    const idx = (side + 1) / 2,
      x = side * w * border;
    c.save();
    if (b.wings[idx] > 0) {
      c.translate(x, 0);
      const wing = [
        0.012, 0.014, 0.115, 0.026, 0.05, 0.065, 0.14, 0.015, 0.09, 0.063,
      ][z];
      c.rotate(wing * side * Math.sin(t * (z === 6 ? 6 : 2.6)));
      c.translate(-x, 0);
      slice(side < 0 ? 0 : 0.5 + border, 0.5 - border);
      if ([0, 1, 7].includes(z)) {
        c.translate(side * w * 0.29, h * 0.08);
        c.rotate(
          -Math.atan2(m.x - (b.x + side * w * 0.29), Math.max(80, m.y - b.y)) *
            0.42,
        );
        circle(c, 0, 0, w * 0.039, "#141b2b", true);
        for (const d of [-1, 1]) {
          line(c, d * 4, 0, d * 4, h * 0.15, "#a2acbd", 4);
          circle(c, d * 4, h * 0.15, b.fire < 0.42 ? 4 : 2, col, true);
        }
      }
    } else {
      const elapsed = t - (b.broken?.[idx] ?? -2);
      if (elapsed < 1.05) {
        c.save();
        c.globalAlpha = 1 - elapsed / 1.05;
        c.translate(x + side * elapsed * 104, elapsed * elapsed * 174);
        c.rotate(side * elapsed * 2.2);
        c.translate(-x, 0);
        slice(side < 0 ? 0 : 0.5 + border, 0.5 - border);
        c.restore();
      }
      c.translate(x, 0);
      for (let j = 0; j < 10; j++) {
        const yy = (j - 5) * h * 0.056;
        line(c, -side * 9, yy, side * (3 + (j % 3) * 4), yy + 4, "#353340", 6);
        line(c, 0, yy, side * ((j % 4) * 3), yy + 3, col, 2);
        const p = (t * 0.88 + j * 0.13) % 1;
        c.globalAlpha = 1 - p;
        circle(
          c,
          side * 7 + Math.sin(j * 9 + t) * 7,
          -p * 47,
          4 + p * 9,
          p < 0.26 ? "#ff8020" : "#464256",
          true,
        );
        c.globalAlpha = 1;
      }
    }
    c.restore();
  }
  const glow = 6 + w * 0.03 + Math.sin(t * 5) * 3;
  c.save();
  c.globalCompositeOperation = "lighter";
  const g = c.createRadialGradient(0, 0, 0, 0, 0, glow * 1.6);
  g.addColorStop(0, col);
  g.addColorStop(1, col + "00");
  circle(c, 0, 0, glow * 1.6, g, true);
  if ([3, 5, 8, 9].includes(z))
    for (let j = 0; j < 4; j++) {
      c.beginPath();
      c.arc(0, 0, h * 0.22, t * 1.6 + j * 1.57, t * 1.6 + j * 1.57 + 0.96);
      c.strokeStyle = col;
      c.stroke();
    }
  c.restore();
  if (!m.outro)
    b.wings.forEach((hp, i) => {
      if (hp <= 0) return;
      const x = (i - 0.5) * w * 0.6;
      line(c, x - 18, h * 0.43, x + 18, h * 0.43, "#111624", 6);
      line(
        c,
        x - 18,
        h * 0.43,
        x - 18 + (36 * hp) / (b.max * 0.13),
        h * 0.43,
        col,
        3,
      );
    });
  c.restore();
}
export function announcement(c, m, art) {
  const z = m.z,
    b = m.boss;
  c.save();
  c.fillStyle = "#020611dd";
  c.fillRect(0, 0, 420, 750);
  c.textAlign = "center";
  function title(s, y, size, color) {
    c.fillStyle = color;
    c.font = "bold " + size + "px Arial";
    c.fillText(s, 210, y,384);
  }
  title(
    m.mode === 5 ? "⚠  CHEFE À VISTA" : "ALERTA  /  ELITE",
    121,
    21,
    "#ff9854",
  );
  line(c, 47, 140, 373, 140, "#fe7943");
  c.drawImage(
    ...sprite(art, m.bossId >= 10 ? "rivals" : "b", z, 3 - m.intro),
    360,
    166,
    30,
    169,
    360,
    166,
  );
  title(bosses[m.bossId].toUpperCase(), 380, 23, "white");
  title(
    m.mode === 5 || m.bossId >= 10
      ? attacks[m.bossId] + (m.cycle ? " + ataque combinado" : "")
      : "Destrua as laterais",
    412,
    17,
    "#9ee7ff",
  );
  title(["Orbe glacial • reduz velocidade","Orbe solar • incendeia o casco","Orbe escuro • drena o escudo"][m.bossId%3],442,15,"#ffbe75");
  title(Math.ceil(m.intro), 521, 74, "#ffca52");
  line(c, 100, 552, 100 + (220 * m.intro) / 3, 552, "#ffac40", 4);
  title(
    "Rival LV " + m.lv + "   •   Volta " + (m.cycle + 1),
    595,
    16,
    "#deefff",
  );
  c.restore();
}
