/* Bowling Aimer page: controls, throw animation, results. Loaded by play-bowling.html after data.js and main.js. */
import RAPIER from "../../vendor/bowling/rapier.mjs";
import { TARGETS, RANGE, FOOT_Z, solve, straightHard, arrival, laydown } from "./aim.js";
import { createSim, boardX, HEAD_Z, BALL_R, DECK_END, DT } from "./sim.js";
import { createScene } from "./scene.js";
import { createGame } from "./game.js";
import { createMusic } from "./music.js";

const T = (window.WAVE || { t: (en) => en }).t;
const $ = (id) => document.getElementById(id);
const ALL = TARGETS[0].pins;
const stage = $("stage"), canvas = $("lane");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Wording ---------- */
const ORD = ["", "1st", "2nd", "3rd", "4th", "5th", "6th", "7th"];
const num = (v) => (Math.round(v * 10) / 10).toFixed(1).replace(/\.0$/, "");
const footText = (f) => {
  const n = f - 20, a = num(Math.abs(n));
  return n === 0 ? T("centre dot", "가운데 점") : n > 0 ? T(`${a} left of the centre dot`, `가운데 점에서 왼쪽 ${a}보드`) : T(`${a} right of the centre dot`, `가운데 점에서 오른쪽 ${a}보드`);
};
const aimText = (a) => {
  const k = Math.floor(a / 5), r = a % 5;
  if (a < 5) return T("outside the 1st arrow", "1번째 화살표 바깥");
  if (r === 0) return T(`${ORD[k]} arrow`, `${k}번째 화살표`);
  if (r <= 1) return T(`just left of the ${ORD[k]} arrow`, `${k}번째 화살표 바로 왼쪽`);
  if (r >= 4) return T(`just right of the ${ORD[k + 1]} arrow`, `${k + 1}번째 화살표 바로 오른쪽`);
  return T(`between the ${ORD[k]} and ${ORD[k + 1]} arrows`, `${k}번째와 ${k + 1}번째 화살표 사이`);
};
const board = (b) => T(`board ${num(b)}`, `${num(b)}번 보드`);
const arriveText = (b) => (b < 0.5 || b > 39.5 ? T("gutter before the pins", "핀 앞에서 거터") : board(b));
const name = (q) => (q.id === "strike" ? T("Strike", "스트라이크") : q.pins.length > 1 ? q.id : T(`Pin ${q.id}`, `${q.id}번 핀`));

/* ---------- State ---------- */
let S = { q: TARGETS[0], way: 0, foot: 26.5, aim: 17.5, custom: false };
let phase = "loading";                       // loading, aim, walk, roll, done
let sim = null, scene = null, clock = 0, plan = null, onResult = null, walkTime = 1.5, slow = 0, tape = [], heat = 0;
let game = null, playing = false;             // playing: game mode is on

const standing = () => ($("full").checked ? ALL : S.q.pins);

/* ---------- Camera ---------- */
const VIEWS = {
  behind: { x: 0, y: 0, z: 0.95, yaw: 0, pitch: 0.24, dist: 9.4 },
  top: { x: 0, y: 0, z: -2.6, yaw: 0, pitch: 0.75, dist: 14.5 },
  game: { x: 0, y: 0, z: -2.1, yaw: 0, pitch: 0.21, dist: 6.4 },
  pins: { x: 0, y: 0.15, z: HEAD_Z - 0.45, yaw: 0, pitch: 0.36, dist: 4.4 },
  show: { x: 0, y: 0.52, z: HEAD_Z - 0.45, yaw: 0, pitch: 0.2, dist: 5 }      // game: pins with the screen above them
};
let viewName = "behind", cam = { ...VIEWS.behind }, goal = { ...VIEWS.behind };
function setView(v, jump) {
  viewName = v; goal = { ...VIEWS[v] };
  if (jump || calm) cam = { ...goal };
  document.querySelectorAll("[data-view]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.view === v));
  wake();
}
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
function orbit(dx, dy) { goal.yaw -= dx * 0.007; goal.pitch = clamp(goal.pitch + dy * 0.006, 0.03, 1.5); wake(); }
function zoom(k) { goal.dist = clamp(goal.dist * k, 1.6, 26); wake(); }

/* One finger sideways turns the view (up and down still scrolls the page); two fingers tilt and zoom. A mouse does everything. */
const touches = new Map();
canvas.addEventListener("pointerdown", (e) => { if (playing && game.press()) return; touches.set(e.pointerId, [e.clientX, e.clientY]); canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener("pointermove", (e) => {
  const p = touches.get(e.pointerId);
  if (!p) return;
  const dx = e.clientX - p[0], dy = e.clientY - p[1];
  if (playing) game.drag(dx / canvas.clientWidth);
  else if (touches.size === 1) orbit(dx, e.pointerType === "touch" ? 0 : dy);
  else {
    const o = [...touches].find(([id]) => id !== e.pointerId)[1];
    const before = Math.hypot(p[0] - o[0], p[1] - o[1]), after = Math.hypot(e.clientX - o[0], e.clientY - o[1]);
    if (after > 10) zoom(before / after);
    orbit(dx / 2, dy / 2);
  }
  touches.set(e.pointerId, [e.clientX, e.clientY]);
});
for (const n of ["pointerup", "pointercancel", "lostpointercapture"]) canvas.addEventListener(n, (e) => touches.delete(e.pointerId));
canvas.addEventListener("wheel", (e) => { if (e.ctrlKey || e.metaKey) { e.preventDefault(); zoom(Math.exp(e.deltaY * 0.004)); } }, { passive: false });
canvas.addEventListener("keydown", (e) => {
  if (playing) return;
  const k = { ArrowLeft: [-14, 0], ArrowRight: [14, 0], ArrowUp: [0, 14], ArrowDown: [0, -14] }[e.key];
  if (k) { e.preventDefault(); orbit(...k); } else if (e.key === "+" || e.key === "=") zoom(0.88); else if (e.key === "-") zoom(1.14);
});
document.querySelectorAll("[data-view]").forEach((b) => b.addEventListener("click", () => setView(b.dataset.view)));
$("zin").addEventListener("click", () => zoom(0.82));
$("zout").addEventListener("click", () => zoom(1.22));

/* ---------- Drawing loop: runs only while something moves, and in the game while the lane is on screen ---------- */
let raf = 0, last = 0, inView = true;
new IntersectionObserver(([e]) => { inView = e.isIntersecting; if (inView) wake(); }).observe(stage);
function wake() { if (!raf && scene) { last = performance.now(); raf = requestAnimationFrame(loop); } }
function insets() {
  if (playing || phase !== "aim" || viewName === "pins") return null;
  return ["in-pins", "in-arrows"].map((id) => { const el = $(id); return { kind: id.slice(3), rect: [el.offsetLeft, el.offsetTop, el.clientWidth, el.clientHeight].map((v, i) => (i < 2 ? v + 1 : v)) }; });
}
function draw() {
  const show = insets();
  stage.classList.toggle("no-insets", !show);
  scene.render(cam, show);
}
function loop(now) {
  const raw = (now - last) / 1000, dt = Math.min(0.05, raw);
  last = now; raf = 0;
  const busy = advance(dt) || (playing && inView);
  if (playing) scene.fx.update(slow || phase === "replay" ? dt * 0.5 : dt, raw);
  let moving = false;
  for (const k in cam) {
    const d = goal[k] - cam[k];
    if (Math.abs(d) > 0.0015) { moving = true; cam[k] += d * (1 - Math.exp(-dt * (phase === "roll" ? 9 : 6))); } else cam[k] = goal[k];
  }
  draw();
  if (busy || moving) raf = requestAnimationFrame(loop);
}

/* ---------- Throw ---------- */
const ARM = 0.72;
const gauss = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());

function throwBall() {
  if (phase !== "aim" && phase !== "done") return;
  if (phase === "done") reset();
  const err = $("wobble").checked ? 0.5 : 0;
  plan = { lay: laydown(S.foot) + gauss() * err, aim: S.aim + gauss() * err };
  launch(standing(), finish);
}
// Walk, swing and roll `plan` { lay, aim, speed, hook } at these pins, then call done(result)
function launch(pins, done, walk = 1.5) {
  if (sim) sim.free();
  sim = createSim(RAPIER, pins); onResult = done; walkTime = walk; slow = 0; tape = [];
  scene.fx.land();
  phase = "walk"; clock = 0;
  scene.showMarks(false);
  $("result").hidden = true;
  if (calm) setView("pins"); else { viewName = "follow"; document.querySelectorAll("[data-view]").forEach((b) => b.setAttribute("aria-pressed", "false")); goal = { x: 0, y: 0.3, z: 0.6, yaw: 0, pitch: 0.24, dist: 6.2 }; if (playing) Object.assign(goal, { pitch: 0.17, dist: 5.4 }); }
  if (!playing) stage.scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" });
  setButton(); audioOn(); wake();
}

// Advance the throw by dt seconds of real time; false when nothing moves any more
function advance(dt) {
  if (playing && phase === "aim") return game.tick(dt);
  if (phase === "walk") {
    clock += dt;
    const u = Math.min(1, clock / walkTime), e = u * u * (3 - 2 * u), z = FOOT_Z + (0.2 - FOOT_Z) * e;
    scene.shoe.position.z = z;
    scene.shoe.position.y = u < 0.75 ? Math.abs(Math.sin(u * Math.PI * 4)) * 0.05 : 0;
    const a = u < 0.35 ? 1.1 * (1 - (u / 0.35) ** 2) : u < 0.7 ? -0.95 * Math.sin((u - 0.35) / 0.35 * Math.PI / 2) : -0.95 * Math.cos((u - 0.7) / 0.3 * Math.PI / 2);
    scene.placeBall(boardX(plan.lay), BALL_R + ARM * (1 - Math.cos(a)), z - 0.2 - ARM * Math.sin(a));
    if (u === 1) { sim.release(boardX(plan.lay), boardX(plan.aim), plan.speed, plan.hook); phase = "roll"; clock = 0; startRoll(); if (playing) scene.fx.roll(heat); }
    return true;
  }
  if (phase === "roll") {
    if (slow && slow <= dt) music.dip(false);
    slow = Math.max(0, slow - dt);
    clock += slow ? dt * 0.35 : dt;          // slow motion just after the ball hits the pins (game only)
    let n = 0;
    const hadImpact = sim.impactT;
    while (clock >= DT && n++ < 14) { sim.step(); clock -= DT; }
    if (n >= 14) clock = 0;
    const b = sim.ball.translation();
    scene.placeBall(b.x, b.y, b.z, sim.ball.rotation());
    scene.syncPins(sim.pins);
    if (hadImpact === null && sim.impactT !== null) {
      crash(sim.pins.filter((p) => p && !p.isSleeping()).length, sim.pins.filter(Boolean).length);
      if (playing) {
        const n = sim.pins.filter(Boolean).length;
        if (b.z > DECK_END) { scene.fx.impact(n / 10); boom(n / 10); if (!calm) { slow = 1.1; music.dip(true); } }
        scene.fx.rest();
      }
    }
    if (playing && b.z < HEAD_Z + 2.4) tape.push({ t: sim.time, hit: sim.impactT !== null, ...scene.snapshot() });
    if (viewName === "follow" && playing) {
      const v = VIEWS.show;
      goal.z = Math.max(v.z, b.z - 0.9); goal.dist = slow ? 3.7 : b.z < HEAD_Z + 6 ? v.dist : 3.9;
      if (b.z < HEAD_Z + 6) { goal.y = slow ? 0.35 : v.y; goal.pitch = v.pitch; }
    } else if (viewName === "follow") {
      const v = VIEWS.pins;
      goal.z = Math.max(v.z, b.z - 0.8);
      if (b.z < HEAD_Z + 6) Object.assign(goal, { y: v.y, pitch: goal.pitch === 0.24 ? v.pitch : goal.pitch, dist: v.dist });
    }
    if (sim.result) settle(sim.result);
    return true;
  }
  if (phase === "replay") {
    clock += dt * (replay.hit ? 0.3 : 0.55);
    while (replay.i < tape.length - 1 && tape[replay.i + 1].t <= clock) replay.i++;
    const f = tape[replay.i];
    scene.restore(f);
    if (f.hit && !replay.hit) { replay.hit = true; scene.fx.impact(1); boom(0.6); scene.fx.rest(); }
    goal.yaw += dt * 0.28 * replay.side;
    if (clock > replay.end) { phase = "done"; replay.done(); }
    return true;
  }
  return false;
}

function settle(r) {
  phase = "done"; slow = 0; music.dip(false);
  if (playing) { if (viewName === "follow") viewName = "show"; Object.assign(goal, VIEWS.show); } else if (viewName === "follow") { const { yaw, pitch, dist } = goal; setView("pins"); Object.assign(goal, { yaw, pitch, dist }); }
  stopRoll();
  onResult(r);
}
// Show the last hit again, slowly and from the side
let replay = null;
function playBack(done) {
  const hit = tape.find((f) => f.hit);
  if (!hit || calm) return false;
  const side = Math.random() < 0.5 ? -1 : 1;
  phase = "replay"; clock = Math.max(tape[0].t, hit.t - 0.28);
  replay = { i: 0, hit: false, end: hit.t + 1.05, side, done };
  goal = { x: 0, y: 0.22, z: HEAD_Z - 0.35, yaw: 0.5 * side, pitch: 0.3, dist: 2.9 }; cam = { ...goal };
  scene.fx.roll(heat); wake();
  return true;
}
function finish(r) {
  const total = r.down.length + r.left.length, target = S.custom || S.q.id === "strike" ? null : S.q;
  const gotTarget = target && target.pins.every((n) => r.down.includes(n));
  let head;
  if (!r.left.length) head = total === 10 ? T("Strike!", "스트라이크!") : T("All cleared!", "모두 처리했습니다!");
  else if (r.gutter && !r.down.length) head = T("Gutter ball", "거터로 빠졌습니다");
  else if (!r.down.length) head = T("Missed", "빗나갔습니다");
  else head = T(`${r.down.length} of ${total} down`, `${total}개 중 ${r.down.length}개`) + (gotTarget && total === 10 ? T(`, ${name(target).toLowerCase()} hit`, `, ${name(target)} 맞힘`) : "");
  const lines = [];
  if (r.left.length && r.down.length) lines.push(T(`Still standing: ${r.left.join(", ")}`, `남은 핀: ${r.left.join(", ")}번`));
  if ($("wobble").checked) lines.push(T(`Laid down on ${num(plan.lay)}, crossed the arrows at ${num(plan.aim)}`, `놓은 곳 ${num(plan.lay)}번, 화살표 통과 ${num(plan.aim)}번 보드`));
  if (r.passBoard !== null) lines.push(T(`At the head-pin line: planned ${num(arrival(S.foot, S.aim))}, rolled ${num(r.passBoard)}`, `1번 핀 줄 도착: 계산 ${num(arrival(S.foot, S.aim))}번, 실제 ${num(r.passBoard)}번 보드`));
  $("res-head").textContent = head;
  $("res-body").innerHTML = lines.map((l) => `<div>${l}</div>`).join("");
  $("result").hidden = false;
  setButton();
}

function reset() {
  if (sim) { sim.free(); sim = null; }
  phase = "aim";
  $("result").hidden = true;
  scene.rack(standing(), S.custom ? [] : S.q.hit);
  scene.setAim(S.foot, S.aim, HEAD_Z - (S.custom ? 0 : S.q.r * 0.264));
  scene.shoe.position.y = 0;
  scene.showMarks(true);
}

/* ---------- Controls ---------- */
function setButton() {
  if (playing) return game.button();
  const b = $("throw");
  b.disabled = phase === "walk" || phase === "roll" || phase === "loading";
  b.textContent = phase === "done" ? T("Throw again", "다시 던지기") : b.disabled && phase !== "loading" ? T("Rolling…", "굴러가는 중…") : T("Throw", "던지기");
  $("rerack").hidden = phase !== "done";
}
function update() {
  const { q, way, foot, aim, custom } = S;
  document.querySelectorAll("[data-q]").forEach((b) => b.setAttribute("aria-pressed", !custom && b.dataset.q === q.id));
  [0, 1].forEach((w) => {
    const b = $("way" + w);
    b.setAttribute("aria-pressed", !custom && way === w);
    b.disabled = w === 0 && straightHard(q);
    b.textContent = [T("Straight", "1자"), T("Diagonal", "대각")][w] + (q.w === w ? T(" (suggested)", " (추천)") : "");
  });
  $("foot").value = foot; $("aim").value = aim;
  $("foot-v").textContent = T(`Board ${num(foot)}`, `${num(foot)}번 보드`); $("aim-v").textContent = T(`Board ${num(aim)}`, `${num(aim)}번 보드`);
  $("foot-t").textContent = footText(foot); $("aim-t").textContent = aimText(aim);
  $("foot").setAttribute("aria-valuetext", `${board(foot)}, ${footText(foot)}`); $("aim").setAttribute("aria-valuetext", `${board(aim)}, ${aimText(aim)}`);
  const L = laydown(foot), to = arrival(foot, aim);
  $("o-lay").textContent = board(L);
  $("o-arr").textContent = arriveText(to);
  $("o-eq").textContent = `4 × ${num(aim)} − 3 × ${num(L)} = ${num(to)}`;
  $("o-note").textContent = custom ? T("Your own line. Pick a pin to go back to the suggested one.", "직접 조정한 경로입니다. 핀을 누르면 추천 위치로 돌아갑니다.")
    : way ? T("Turn your shoulders and toes slightly toward the 3rd arrow.", "어깨와 발끝도 3번째 화살표 쪽으로 살짝 돌리세요.")
      : q.t < 5 ? T("Close to the gutter. The diagonal line is safer.", "거터에 빠지기 쉽습니다. 대각을 권합니다.")
        : T("Keep your shoulders and toes square to the lane.", "어깨와 발끝은 정면으로 두세요.");
  if (scene && phase !== "loading" && !playing) {
    const thrown = phase !== "aim";
    reset(); stopRoll(); setButton();
    if (thrown) setView("behind"); else wake();
  }
}
function pick(q, way = q.w) {
  if (straightHard(q)) way = 1;
  S = { q, way, ...solve(q, way), custom: false };
  update();
}
function nudge(key, v) { S = { ...S, custom: true, [key]: clamp(v, ...RANGE[key]) }; update(); }

document.querySelectorAll("[data-q]").forEach((b) => {
  const q = TARGETS.find((t) => t.id === b.dataset.q);
  if (q.pins.length === 1) b.setAttribute("aria-label", name(q));
  b.addEventListener("click", () => pick(q));
});
[0, 1].forEach((w) => $("way" + w).addEventListener("click", () => pick(S.q, w)));
for (const k of ["foot", "aim"]) {
  [$(k).min, $(k).max] = RANGE[k];
  $(k).addEventListener("input", (e) => nudge(k, +e.target.value));
}
document.querySelectorAll("[data-step]").forEach((b) => b.addEventListener("click", () => { const [k, d] = b.dataset.step.split(":"); nudge(k, S[k] + +d); }));
$("full").addEventListener("change", update);
$("throw").addEventListener("click", () => { if (!playing) throwBall(); });
$("rerack").addEventListener("click", update);

/* ---------- Sound: made in code, no audio files ---------- */
let ac = null, noise = null, rollNode = null;
function audioOn() {
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === "suspended") ac.resume();
    if (!noise) { noise = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  } catch (e) { ac = null; }
}
function startRoll() {
  if (!ac || !$("sfx").checked) return;
  const src = ac.createBufferSource(), lp = ac.createBiquadFilter(), g = ac.createGain();
  src.buffer = noise; src.loop = true; lp.type = "lowpass"; lp.frequency.value = 170;
  g.gain.setValueAtTime(0.5, ac.currentTime); g.gain.linearRampToValueAtTime(0.22, ac.currentTime + 2.3);
  src.connect(lp).connect(g).connect(ac.destination); src.start();
  rollNode = { src, g };
}
function stopRoll() { if (rollNode) { rollNode.g.gain.cancelScheduledValues(ac.currentTime); rollNode.g.gain.setTargetAtTime(0, ac.currentTime, 0.08); rollNode.src.stop(ac.currentTime + 0.5); rollNode = null; } }
function crash(hit, standingCount) {
  stopRoll();
  if (!ac || !$("sfx").checked || !hit) return;
  const n = standingCount > 3 ? 13 : 2 + hit;
  for (let i = 0; i < n; i++) {
    const t = ac.currentTime + (i ? Math.random() ** 1.6 * 0.55 : 0), src = ac.createBufferSource(), bp = ac.createBiquadFilter(), g = ac.createGain();
    src.buffer = noise; bp.type = "bandpass"; bp.frequency.value = 900 + Math.random() * 1500; bp.Q.value = 5;
    g.gain.setValueAtTime(i ? 0.5 : 1.1, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.09 + Math.random() * 0.08);
    src.connect(bp).connect(g).connect(ac.destination); src.start(t, Math.random()); src.stop(t + 0.25);
  }
}

// Deep thump under the pin clatter
function boom(k) {
  if (!ac || !$("sfx").checked) return;
  const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
  o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(34, t + 0.45);
  g.gain.setValueAtTime(0.35 + 0.5 * k, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.55);
  o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.6);
}
// Filtered noise with a swell: crowd (long, wide) or a firework (short, low)
function hiss(freq, q, peak, rise, len) {
  if (!ac || !noise || !$("sfx").checked) return;
  const t = ac.currentTime, src = ac.createBufferSource(), bp = ac.createBiquadFilter(), g = ac.createGain();
  src.buffer = noise; src.loop = true; bp.type = "bandpass"; bp.frequency.value = freq; bp.Q.value = q;
  g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + rise); g.gain.exponentialRampToValueAtTime(0.001, t + len);
  src.connect(bp).connect(g).connect(ac.destination); src.start(t, Math.random()); src.stop(t + len);
}
function cheer(level) {
  hiss(1100, 0.7, 0.07 + level * 0.035, 0.35, 1.6 + level * 0.5); hiss(650, 1, 0.05 + level * 0.03, 0.5, 1.8 + level * 0.5);
}

// Short run of plucked notes that fits the music (all from C major pentatonic) and lands on its beat. 0 perfect power, 1 spare, 2 and up strike
const RUNS = [[84, 88], [76, 79, 84], [69, 72, 76, 79, 84, 88], [72, 76, 79, 84, 88, 91], [72, 76, 79, 84, 88, 91, 96, 100]];
function sting(level) {
  if (!ac || !$("sfx").checked) return;
  const t0 = music.next16() ?? ac.currentTime, step = 60 / 124 / 4;
  RUNS[level].forEach((m, i, all) => {
    const t = t0 + i * step, end = i === all.length - 1 ? 1.1 : 0.4, lp = ac.createBiquadFilter(), g = ac.createGain();
    lp.type = "lowpass"; lp.frequency.setValueAtTime(6500, t); lp.frequency.exponentialRampToValueAtTime(900, t + end * 0.6);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.09, t + 0.004); g.gain.setTargetAtTime(0, t + 0.004, end / 4);
    for (const [type, k, d] of [["sawtooth", 1, -6], ["triangle", 1, 6], ["sine", 2, 0]]) { const o = ac.createOscillator(); o.type = type; o.detune.value = d; o.frequency.value = 440 * 2 ** ((m - 69) / 12) * k; o.connect(lp); o.start(t); o.stop(t + end + 0.3); }
    lp.connect(g).connect(ac.destination);
  });
  if (level > 1) hiss(7000, 0.4, 0.16, 0.005, 1.6);                         // crash cymbal
}

/* ---------- Background music (game only) and the two sound buttons ---------- */
const music = createMusic();
const saved = (k) => { try { return localStorage.getItem(k) !== "off"; } catch (e) { return true; } };
const keep = (k, v) => { try { localStorage.setItem(k, v ? "on" : "off"); } catch (e) {} };
let musicOn = saved("bowl-music");
$("sfx").checked = saved("bowl-sound");
function startMusic() { if (musicOn && playing && ac && !document.hidden) music.start(ac); }
function toggles() { $("mus").setAttribute("aria-pressed", musicOn); $("snd").setAttribute("aria-pressed", $("sfx").checked); }
$("mus").addEventListener("click", () => { musicOn = !musicOn; keep("bowl-music", musicOn); toggles(); if (musicOn) { audioOn(); startMusic(); } else music.stop(); });
$("snd").addEventListener("click", () => { $("sfx").checked = !$("sfx").checked; $("sfx").dispatchEvent(new Event("change")); });
$("sfx").addEventListener("change", () => { keep("bowl-sound", $("sfx").checked); if (!$("sfx").checked) stopRoll(); toggles(); });
document.addEventListener("visibilitychange", () => { if (!ac) return; if (document.hidden) ac.suspend(); else ac.resume(); });
toggles();

/* ---------- Practice or game ---------- */
function setMode(on) {
  playing = on;
  document.body.classList.toggle("gaming", on);
  document.querySelectorAll("[data-mode]").forEach((b) => b.setAttribute("aria-pressed", (b.dataset.mode === "game") === on));
  try { localStorage.setItem("bowl-mode", on ? "game" : "aim"); } catch (e) {}
  if (!scene || phase === "loading") return;
  stopRoll(); if (on) { if (musicOn) music.build(); } else music.stop();
  scene.fx.setOn(on, new URLSearchParams(location.search).get("fx") === "high");
  if (on) game.open(); else { game.close(); phase = "done"; update(); setView("behind"); }
}
document.querySelectorAll("[data-mode]").forEach((b) => b.addEventListener("click", () => { if ((b.dataset.mode === "game") !== playing) setMode(b.dataset.mode === "game"); }));

/* ---------- Start ---------- */
document.querySelector('.nav-links a[href="play.html"]')?.classList.add("active");
pick(TARGETS[0]);
const fail = (en, ko) => { $("load").hidden = false; $("load").textContent = T(en, ko); };
(async () => {
  try { scene = createScene(canvas, calm); } catch (e) {
    console.error(e);
    return fail("This browser can't show 3D (WebGL is off). The numbers beside the lane still work.", "이 브라우저에서는 3D(WebGL)를 쓸 수 없습니다. 위치 계산은 그대로 쓸 수 있습니다.");
  }
  try { await RAPIER.init(); } catch (e) {
    console.error(e);
    return fail("The simulation couldn't start. Please reload the page.", "시뮬레이션을 시작하지 못했습니다. 페이지를 새로 고쳐 주세요.");
  }
  $("load").hidden = true;
  phase = "aim";
  new ResizeObserver(() => { scene.resize(stage.clientWidth, stage.clientHeight); draw(); }).observe(stage);
  scene.resize(stage.clientWidth, stage.clientHeight);
  update(); setButton(); setView("behind", true);
  game = createGame({
    T, $, scene, calm, setView, wake, sting, cheer, music, startMusic, audioOn, stage, gauss, playBack, fx: scene.fx,
    ready(pins) { if (sim) { sim.free(); sim = null; } phase = "aim"; scene.rack(pins, []); scene.showMarks(false); scene.showTags(false); setView("game"); setButton(); },
    launch(pins, p, done, level) { plan = p; heat = level; scene.setGuide(null); launch(pins, done, 0.9); }
  });
  scene.fx.beatOf = music.beat;
  scene.fx.onTheme = (c) => { for (const k in c) $("arena").style.setProperty("--" + k, c[k]); };
  let want = null;
  try { want = new URLSearchParams(location.search).get("mode") || localStorage.getItem("bowl-mode"); } catch (e) {}
  if (want === "game") setMode(true);
})();
