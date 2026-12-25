// Coordinates are fractions of the ship frame, mirrored about the cockpit.
// Hardpoint x/y, nozzle x/y and barrel scale.
export const mounts = [
  [0.16, 0.07, 0.087, 0.407, 1],
  [0.092, 0.06, 0, 0.414, 0.82],
  [0.229, -0.065, 0.14, 0.39, 1],
  [0.15, 0.002, 0.072, 0.239, 0.85],
  [0.135, 0.05, 0.097, 0.38, 0.9],
  [0.17, 0.02, 0.14, 0.383, 1],
  [0.171, 0.054, 0.06, 0.31, 1],
  [0.235, -0.083, 0.131, 0.31, 1.05],
  [0.124, 0.04, 0.065, 0.28, 0.88],
  [0.142, 0.06, 0.07, 0.321, 0.93],
  [0.246, 0.005, 0.17, 0.31, 0.92],
  [0.14, 0.067, 0, 0.38, 0.93],
];
export const burn = [
  "#36dbff",
  "#ff8729",
  "#b980ff",
  "#ffcd40",
  "#ff3528",
  "#56e5ff",
  "#ff56e8",
  "#fffba0",
];
export function mounted(p, html) {
  const [x, y, n, h, s] = mounts[p.ship],
    g = p.gun;
  const jets = (n ? [-1, 1] : [0])
    .map(
      (side) =>
        '<span class="exhaust" style="left:' +
        (50 + n * 100 * side) +
        "%;top:" +
        (50 + h * 100) +
        "%;color:" +
        burn[p.motor] +
        '"></span>',
    )
    .join("");
  const guns = [-1, 1]
    .map(
      (side) =>
        '<span class="barrel" style="left:' +
        (50 + x * 100 * side) +
        "%;top:" +
        (50 + y * 100) +
        "%;width:" +
        s * 29 +
        "%;background-position:" +
        ((g % 4) * 100) / 3 +
        "% " +
        Math.floor(g / 4) * 50 +
        '%"></span>',
    )
    .join("");
  return html.replace(
    "</i>",
    jets +
      guns +
      '<span class="halo ' +
      (p.shield >= 4 ? "prime" : "") +
      '" style="background-position:' +
      ((p.shield % 4) * 100) / 3 +
      '% 0"></span></i>',
  );
}
export function muzzle(m, side) {
  const [x, y, , , s] = mounts[m.p.ship];
  const dx = x * 70 * side,
    dy = (y - s * 0.137) * 70;
  const a = m.bank;
  return {
    x: m.x + dx * Math.cos(a) - dy * Math.sin(a),
    y: m.y + dx * Math.sin(a) + dy * Math.cos(a),
  };
}
export function hardpoints(c, m, atlas) {
  const [x, y, , , s] = mounts[m.p.ship],
    g = m.p.gun;
  const size = 70 * 0.29 * s;
  for (const side of [-1, 1]) {
    const kick = Math.max(
      0,
      1 - (m.time - m.lastShot[side]) / Math.min(0.11, m.delay),
    );
    c.drawImage(
      atlas,
      (g % 4) * 160,
      Math.floor(g / 4) * 160,
      160,
      160,
      x * 70 * side - size / 2,
      y * 70 - size / 2 + kick * 2,
      size,
      size,
    );
  }
}
