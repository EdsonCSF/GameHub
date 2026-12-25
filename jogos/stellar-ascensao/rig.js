// Coordinates are fractions of the ship frame, mirrored about the cockpit.
// Hardpoint x/y, nozzle x/y and barrel scale.
export const mounts = [
  [0.165, 0.07, 0.082, 0.262, 1],
  [0.103, 0.072, 0, 0.29, 0.83],
  [0.218, -0.035, 0.135, 0.29, 1.15],
  [0.192, 0.005, 0.068, 0.24, 0.94],
  [0.143, 0.073, 0.097, 0.29, 0.94],
  [0.192, 0.02, 0.135, 0.27, 1],
  [0.175, 0.07, 0.07, 0.265, 1],
  [0.246, -0.08, 0.13, 0.27, 1.12],
  [0.14, 0.04, 0.07, 0.275, 0.86],
  [0.15, 0.06, 0.096, 0.31, 0.93],
  [0.25, 0.02, 0.172, 0.31, 0.94],
  [0.14, 0.067, 0, 0.32, 0.93],
];
export const burn = ["#36dbff", "#ff8729", "#b980ff", "#ffcd40"];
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
  return html.replace("</i>", jets + guns + "</i>");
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
