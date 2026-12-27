/* Throws every recommended path of play-bowling.html through the same physics as the page and prints what falls.
   Run: node tools/bowling_check.mjs  (needs Node 20+) */
import RAPIER from "../assets/vendor/bowling/rapier.mjs";
import { TARGETS, solve, straightHard, arrival, laydown } from "../assets/js/bowling/aim.js";
import { createSim, boardX } from "../assets/js/bowling/sim.js";

await RAPIER.init();
const throwBall = (pins, foot, aim) => {
  const s = createSim(RAPIER, pins);
  for (let i = 0; i < 60; i++) s.step();
  if (s.downPins().length) throw new Error("pins fell before the throw");
  s.release(boardX(laydown(foot)), boardX(aim));
  while (!s.result) s.step();
  const r = { ...s.result, time: s.time };
  s.free();
  return r;
};
let bad = 0;
for (const q of TARGETS) for (const way of [0, 1]) {
  if (!way && straightHard(q)) continue;
  const { foot, aim } = solve(q, way), r = throwBall(q.pins, foot, aim), calc = arrival(foot, aim);
  const hitsTarget = q.id === "strike" ? r.down.includes(1) : r.down.length > 0;
  const same = r.passBoard === null || Math.abs(r.passBoard - calc) < 0.3;
  if (!hitsTarget || !same) bad++;
  console.log(`${q.id.padEnd(9)} ${way ? "diagonal" : "straight"}${q.w === way ? "*" : " "} foot ${foot} aim ${aim}  calc ${calc.toFixed(1)}  sim ${r.passBoard?.toFixed(1) ?? "-"}  down [${r.down}] left [${r.left}] ${r.gutter ? "gutter" : ""} ${r.time.toFixed(1)}s`);
}
console.log(bad ? `${bad} path(s) need a look` : "all paths reach their target");
process.exitCode = bad ? 1 : 0;
