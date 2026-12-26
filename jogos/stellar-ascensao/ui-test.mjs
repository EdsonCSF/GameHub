import assert from "node:assert/strict";
let next, state;
let seed = 13;
Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const ctx = new Proxy(
  {
    createRadialGradient: () => ({ addColorStop() {} }),
    createLinearGradient: () => ({ addColorStop() {} }),
  },
  { get: (o, k) => o[k] || (() => {}) },
);
const panel = {
    addEventListener() {},
    querySelectorAll() {
      return [];
    },
  },
  canvas = { getContext: () => ctx };
globalThis.document = {
  querySelector: (s) => (s === "canvas" ? canvas : panel),
};
globalThis.window = globalThis;
globalThis.Image = class {
  async decode() {}
};
globalThis.localStorage = {
  getItem: () => null,
  setItem: (k, v) => (state = JSON.parse(v)),
};
globalThis.requestAnimationFrame = (f) => (next = f);
await import("./main.js");
await new Promise((r) => setTimeout(r, 5));
function click(id) {
  assert(panel.innerHTML.includes('data-id="' + id + '"'), id);
  panel.onclick({ target: { closest: () => ({ dataset: { id } }) } });
}
click("lobby");
for (let a of [
  "build",
  "ship",
  "pilot",
  "shield",
  "motor",
  "drone",
  "gun",
  "map",
  "start",
  "pause",
  "resume",
  "use1",
])
  click(a);
for (let i = 0; i < 1550; i++) {
  next(i * 17);
  if (i % 120 === 0 && panel.className === "flight") {
    click("use2");
    click("use3");
    click("use1");
  }
  if (panel.innerHTML.includes("card2")) click("card2");
}
assert.equal(state.stage, 2);
click("build");
click("ship");
click("item1");
click("apply");
assert.equal(state.ship, 1);
console.log("menu + hangar + victory + purchase OK");
const before = JSON.stringify(state);
click("build");
click("home");
click("goals");
click("home");
click("training");
for (let b = 0; b < 20; b++) {
  click("boss" + b);
  for (let i = 0; i < 6000; i++) {
    next((1600 + 6000 * b + i) * 17);
    if (panel.innerHTML.includes("card0")) click("card0");
    if (panel.innerHTML.includes("Outros chefes")) break;
  }
  click("training");
  assert.equal(JSON.stringify(state), before);
}
console.log("20 practice battles, unchanged save");
