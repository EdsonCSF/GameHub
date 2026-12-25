import assert from "node:assert/strict";
import { stats, initial, rank } from "./data.js";
import { lists } from "./panels.js";
import { Battle } from "./battle.js";
const p = initial();
let checks = 0;
for (const [type, items] of Object.entries(lists)) {
  for (let i = 0; i < items.length; i++) {
    const id = type + i;
    const base = { ...p, [type]: i };
    for (let n = 2; n <= 8; n++) {
      const improved = { ...base, ranks: { [id]: n } };
      const m = new Battle(improved, 1);
      const previous = stats({ ...base, ranks: { [id]: n - 1 } });
      assert.equal(rank(improved, type), n);
      assert(
        Object.entries(stats(improved)).some(
          ([k, v]) => k !== "droneLevel" && v !== previous[k],
        ),
      );
      for (const [k, v] of Object.entries(stats(improved)))
        assert(Number.isFinite(v) && m[k] === v);
      checks++;
    }
  }
}
console.log(checks, "upgrade transitions");
