// Bake one 6-frame strip per model on first appearance. Keep the pivot and
// weapon hardpoints stationary. Move outer fins and light the energy cells.
const strips = new Map();
export function sprite(art, type, id, time) {
  const boss = type === "b" || type === "rivals",
    enemy = type === "e",
    w = boss ? 360 : 160,
    h = boss ? 166 : 160,
    cols = boss ? 2 : 3;
  const source = art[type],
    x = (id % cols) * w,
    y = Math.floor(id / cols) * h;
  if (!document.createElement) return [source, x, y];
  const key = type + id;
  if (!strips.has(key)) {
    const sheet = document.createElement("canvas");
    sheet.width = w * 6;
    sheet.height = h;
    const c = sheet.getContext("2d");
    const tint = boss
      ? [
          "#75ceff",
          "#ff731c",
          "#ff2749",
          "#f64fff",
          "#79faff",
          "#ffbe20",
          "#f2298c",
          "#ff7514",
          "#c15eff",
          "#e05fff",
        ][id]
      : enemy
        ? "#ff5140"
        : "#50eaff";
    for (let k = 0; k < 6; k++) {
      const phase = (k * Math.PI) / 3,
        p = Math.sin(phase);
      c.save();
      c.translate(k * w, 0);
      c.beginPath();
      c.rect(0, 0, w, h);
      c.clip();
      const edge = boss ? 0 : enemy ? 36 : 29;
      c.drawImage(
        source,
        x + edge,
        y,
        w - edge * 2,
        h,
        edge,
        0,
        w - edge * 2,
        h,
      );
      if (edge)
        for (const side of [-1, 1]) {
          const joint = side < 0 ? edge : w - edge;
          c.save();
          c.translate(joint, h * 0.51);
          c.rotate(side * p * (enemy ? 0.11 : 0.055));
          c.translate(-joint, -h * 0.51);
          const a = side < 0 ? 0 : w - edge - 2;
          c.drawImage(source, x + a, y, edge + 2, h, a, 0, edge + 2, h);
          c.restore();
        }
      c.globalCompositeOperation = "source-atop";
      for (const side of [-1, 1]) {
        const xx = w * (0.5 + side * (boss ? 0.27 : 0.18)),
          yy = h * (boss ? 0.51 : enemy ? 0.39 : 0.62);
        const radius = (boss ? 37 : 20) * (1 + 0.27 * p);
        const g = c.createRadialGradient(xx, yy, 0, xx, yy, radius);
        g.addColorStop(0, tint);
        g.addColorStop(1, tint + "00");
        c.fillStyle = g;
        c.globalAlpha = 0.45 + 0.33 * p;
        c.fillRect(0, 0, w, h);
      }
      c.globalAlpha = 0.14;
      c.fillStyle = "#dcf8ff";
      for (let j = 0; j < 2; j++)
        c.fillRect(w * (0.12 + (0.76 * k) / 5) + j * 6, 0, j ? 2 : 4, h);
      c.restore();
    }
    strips.set(key, sheet);
  }
  return [
    strips.get(key),
    w * (Math.floor(time * (boss ? 7 : enemy ? 11 : 9) + id) % 6),
    0,
  ];
}
