/* Ten-pin scoring and pin facts for the bowling game. Pure functions, checked by tools/bowling_check.mjs. */
import { PIN_POS } from "./sim.js";

// rolls: pins knocked down by each ball. Returns ten frames { balls, marks, total } plus where play stands.
export function scoreCard(rolls) {
  const frames = [];
  let i = 0, sum = 0, open = true;
  for (let f = 0; f < 10; f++) {
    const [a, b, c] = [rolls[i], rolls[i + 1], rolls[i + 2]];
    const strike = a === 10, spare = !strike && b !== undefined && a + b === 10;
    let balls, need = strike || spare ? 3 : 2;
    if (f === 9) balls = rolls.slice(i, i + need); else balls = strike ? [a] : rolls.slice(i, i + 2);
    const known = rolls.length >= i + need;
    if (known && open) sum += need === 3 ? a + b + c : a + b; else open = false;
    frames.push({ balls, marks: marks(balls), total: known && open ? sum : null, done: f === 9 ? balls.length === need : strike || balls.length === 2 });
    i += f === 9 ? balls.length : strike ? 1 : 2;
  }
  const current = frames.findIndex((f) => !f.done);
  return { frames, current, over: current < 0, total: frames.reduce((t, f) => f.total ?? t, 0) };
}
function marks(balls) {
  let fresh = true, before = 0;
  return balls.map((n) => {
    let m = n === 0 ? "–" : String(n);
    if (fresh && n === 10) return "X";
    if (!fresh && before + n === 10) { m = "/"; fresh = true; before = 0; return m; }
    before = fresh ? n : 0; fresh = !fresh;
    return m;
  });
}
// Does the next ball meet a full rack? (first ball of a frame, or after a strike or spare in the 10th)
export function freshRack(rolls) {
  const { frames, current } = scoreCard(rolls);
  if (current < 0) return false;
  const m = frames[current].marks;
  return m.length === 0 || m[m.length - 1] === "X" || m[m.length - 1] === "/";
}
// Strikes in a row at the end of the game so far
export function streak(rolls) {
  const { frames } = scoreCard(rolls);
  const all = frames.flatMap((f) => f.marks);
  let n = 0;
  while (n < all.length && all[all.length - 1 - n] === "X") n++;
  return n;
}
// Split: head pin down and the rest in two or more groups that don't touch each other
export function isSplit(left) {
  if (left.length < 2 || left.includes(1)) return false;
  const seen = new Set([left[0]]), todo = [left[0]];
  while (todo.length) {
    const p = PIN_POS[todo.pop() - 1];
    for (const n of left) { const q = PIN_POS[n - 1]; if (!seen.has(n) && Math.hypot(p.x - q.x, p.z - q.z) < 0.32) { seen.add(n); todo.push(n); } }
  }
  return seen.size < left.length;
}
