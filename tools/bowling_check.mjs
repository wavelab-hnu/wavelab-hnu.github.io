/* Throws every recommended path of play-bowling.html through the same physics as the page and prints what falls.
   Run: node tools/bowling_check.mjs  (needs Node 20+) */
import RAPIER from "../assets/vendor/bowling/rapier.mjs";
import { TARGETS, solve, straightHard, arrival, laydown } from "../assets/js/bowling/aim.js";
import { createSim, boardX } from "../assets/js/bowling/sim.js";
import { scoreCard, freshRack, streak, isSplit } from "../assets/js/bowling/score.js";
import { botPlan } from "../assets/js/bowling/game.js";

/* Scoring */
const same = (what, got, want) => { if (JSON.stringify(got) !== JSON.stringify(want)) { console.log(`scoring: ${what} gave ${JSON.stringify(got)}, expected ${JSON.stringify(want)}`); process.exitCode = 1; } };
const rep = (n, a) => Array(n).fill(a).flat();
same("perfect game", scoreCard(rep(12, 10)).total, 300);
same("all 5/", scoreCard(rep(21, 5)).total, 150);
same("all 9-", scoreCard(rep(10, [9, 0])).total, 90);
same("gutter game", scoreCard(rep(20, 0)).total, 0);
const known = scoreCard([10, 7, 3, 9, 0, 10, 0, 8, 8, 2, 0, 6, 10, 10, 10, 8, 1]);
same("known game", [known.total, known.over], [167, true]);
same("known totals", known.frames.map((f) => f.total), [20, 39, 48, 66, 74, 84, 90, 120, 148, 167]);
same("waiting for a bonus", scoreCard([10, 3]).frames[0].total, null);
same("10th marks", scoreCard([...rep(18, 0), 10, 3, 7]).frames[9].marks, ["X", "3", "/"]);
same("10th 0 then 10", scoreCard([...rep(18, 0), 0, 10, 10]).frames[9].marks, ["–", "/", "X"]);
same("10th open ends", scoreCard([...rep(18, 0), 4, 5]).over, true);
same("10th needs a third ball", scoreCard([...rep(18, 0), 4, 6]).over, false);
same("racks", [[], [4], [4, 3], [10], [...rep(18, 0), 10], [...rep(18, 0), 10, 4], [...rep(18, 0), 4, 6]].map(freshRack), [true, false, true, true, true, false, true]);
same("streak", [streak([10, 10, 10]), streak([10, 3]), streak([0, 10])], [3, 0, 0]);
same("splits", [[7, 10], [4, 7], [2, 4, 5], [1, 10], [5, 7], [3, 10]].map(isSplit), [true, false, false, false, true, true]);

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

/* How good is the computer player? */
if (process.argv.includes("--bot")) {
  const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random()), totals = [];
  for (let g = 0; g < 12; g++) {
    const rolls = []; let left = q0();
    while (!scoreCard(rolls).over) {
      if (freshRack(rolls)) left = q0();
      const p = botPlan(left, gauss), s = createSim(RAPIER, left);
      s.release(boardX(p.lay), boardX(p.aim), p.speed, p.hook);
      while (!s.result) s.step();
      rolls.push(s.result.down.length); left = s.result.left; s.free();
    }
    totals.push(scoreCard(rolls).total);
  }
  totals.sort((a, b) => a - b);
  console.log(`computer player over 12 games: ${totals[0]} to ${totals[11]}, median ${totals[6]}`);
}
function q0() { return [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; }
