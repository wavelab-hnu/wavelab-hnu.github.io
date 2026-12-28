/* Ten-frame bowling game on the same lane and physics as the aiming practice.
   One turn: move the ball, stop the swinging arrow, stop the power bar. */
import { TARGETS, solve, laydown, FOOT_TO_BALL, FOOT_Z } from "./aim.js";
import { boardX, BALL_R } from "./sim.js";
import { scoreCard, freshRack, streak, isSplit } from "./score.js";

const ALL = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const SWING = 3.4, SWING_T = 3, POWER_T = 1.7;          // arrow: boards to each side, seconds there and back; power bar: seconds
const GOOD = [0.62, 0.86], PERFECT = [0.7, 0.78];                              // green part of the power bar
const HOOK = 0.26;                                      // m/s², about 8 to 9 boards of curve at the pins
const LAY = [3, 37];

// The computer aims like the practice chart does, with a human-sized error
export function botPlan(left, gauss) {
  const key = left.join("·"), lead = left[0];
  const q = left.length === 10 ? TARGETS[0] : TARGETS.find((t) => t.pins.join("·") === key) || TARGETS.find((t) => t.id === String(lead));
  const s = solve(q, q.w);
  return { lay: laydown(s.foot) + gauss() * 1.2, aim: s.aim + gauss() * 1.9, speed: 7.2 + gauss() * 0.3, hook: 0 };
}

export function createGame(E) {
  const { T, $, scene, calm, gauss } = E;
  const arena = $("arena"), btn = $("throw");
  const store = { get best() { try { return +localStorage.getItem("bowl-best") || 0; } catch (e) { return 0; } }, set best(v) { try { localStorage.setItem("bowl-best", v); } catch (e) {} } };
  let players = [], turn = 0, left = ALL, lay = 17.5, aim = 17.5, power = 0, hook = 0, step = "menu", t = 0, timer = 0, next = null;

  /* ---------- Score card ---------- */
  function card() {
    $("cards").innerHTML = players.map((p, i) => {
      const s = scoreCard(p.rolls);
      return `<div class="scard${i === turn && step !== "over" ? " on" : ""}"><div class="who"><span>${p.name}</span><b>${s.total}</b></div><ol>${s.frames.map((f, k) =>
        `<li class="${k === s.current && i === turn ? "now" : ""}"><i>${[0, 1, 2].slice(0, k === 9 ? 3 : 2).map((j) => { const m = k < 9 && f.marks[0] === "X" ? ["", "X"][j] : f.marks[j] || ""; return `<u class="${m === "X" ? "x" : m === "/" ? "s" : ""}">${m}</u>`; }).join("")}</i><b>${f.total ?? ""}</b></li>`).join("")}</ol></div>`;
    }).join("");
  }

  /* ---------- Turn ---------- */
  const me = () => players[turn];
  function startTurn(keepLeft) {
    clearTimeout(timer); next = null;
    if (!keepLeft) left = ALL;
    aim = lay; hook = 0; spin(); power = 0;
    step = me().bot ? "bot" : "place"; t = 0;
    $("pop").hidden = true;
    E.ready(left); E.fx.cool(); if (!keepLeft || left.length === 10) E.fx.dropPins(); place(); card();
    const f = scoreCard(me().rolls).current + 1;
    say(me().bot ? T("The computer is aiming…", "컴퓨터가 조준 중…")
      : (players.length > 1 ? `${me().name} · ` : "") + T(`Frame ${f}`, `${f}프레임`) + (left.length < 10 ? T(`, ${left.length} left`, `, 남은 핀 ${left.length}개`) : ""));
    E.fx.message(me().bot ? "WAVE Bot" : left.length < 10 ? T("SPARE CHANCE", "스페어 찬스") : "");
    if (me().bot) timer = setTimeout(() => throwIt(botPlan(left, gauss)), 900);
  }
  function place() { scene.shoe.position.set(boardX(lay + FOOT_TO_BALL), 0, FOOT_Z); scene.placeBall(boardX(lay), BALL_R, 0); scene.setGuide(step === "bot" ? null : lay, aim); $("meter").hidden = step !== "power"; E.wake(); }
  function spin() { document.querySelectorAll("[data-spin]").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.spin === hook)); }
  const say = (m) => { $("say").textContent = m; };

  // One press moves the turn on; true when the press was used
  function press() {
    if (step === "dir") { step = "power"; t = 0; place(); button(); return true; }
    if (step === "power") {
      const over = power > GOOD[1] ? (power - GOOD[1]) / (1 - GOOD[1]) : 0, good = power >= GOOD[0] && !over;
      const perfect = power >= PERFECT[0] && power <= PERFECT[1];
      if (perfect) { pop(T("PERFECT!", "퍼펙트 파워!"), "", 1); E.tune([[15, 0, 1], [22, 0.6, 2]]); setTimeout(() => { if (step === "roll") $("pop").hidden = true; }, 900); }
      throwIt({ lay, aim: aim + gauss() * (perfect ? 0 : good ? 0.05 : 0.12 + over * 0.7), speed: 4.8 + power * 3.6, hook: hook * HOOK }, perfect);
      return true;
    }
    if ((step === "after" || step === "replay") && next) { const go = next; next = null; clearTimeout(timer); go(); return true; }
    return false;
  }
  function main() {
    E.audioOn();
    if (step === "place") { step = "dir"; t = 0; place(); button(); } else press();
  }
  // Ball effect: gold after one strike or a perfect throw, fire after two, plasma after three
  function throwIt(plan, perfect) {
    const run = left.length === 10 ? streak(me().rolls) : 0;
    step = "roll"; $("meter").hidden = true;
    if (run > 1) say(T("Your ball is on fire!", "공에 불이 붙었습니다!"));
    E.launch(left, plan, result, Math.min(3, Math.max(run, perfect ? 1 : 0)));
  }
  const tri = (u) => 1 - Math.abs(1 - 2 * (u % 1));      // 0 to 1 and back at a steady pace
  function tick(dt) {
    t += dt;
    if (step === "dir") { aim = lay + SWING * (1 - 2 * tri(t / SWING_T + 0.25)); scene.setGuide(lay, aim); return true; }
    if (step === "power") { power = tri(t / POWER_T); $("level").style.transform = `scaleY(${power})`; return true; }
    return false;
  }

  function result(r) {
    const p = me(), first = freshRack(p.rolls);
    p.rolls.push(r.down.length);
    const n = r.down.length, clear = !r.left.length, run = streak(p.rolls), s = scoreCard(p.rolls);
    step = "after"; card(); button();
    let head, sub = "", happy = 0;
    if (clear && first) {
      head = ["", T("Strike!", "스트라이크!"), T("Double!", "더블!"), T("Turkey!", "터키!")][run] || T(`${run} in a row!`, `${run}연속 스트라이크!`);
      sub = run > 2 ? T("Unstoppable.", "멈출 수가 없네요.") : ""; happy = Math.min(run + 1, 4);
    } else if (clear) { head = T("Spare!", "스페어!"); happy = 1; }
    else if (r.gutter && !n) { head = T("Gutter…", "거터…"); sub = T("Try the middle of the lane.", "레인 가운데를 노려 보세요."); }
    else if (!n) head = T("Missed!", "빗나갔어요!");
    else if (first && isSplit(r.left)) { head = T("Split!", "스플릿!"); sub = T(`${n} down, ${r.left.join("-")} left`, `${n}개 쓰러짐, 남은 핀 ${r.left.join("-")}`); }
    else { head = T(`${n} pin${n > 1 ? "s" : ""}`, `${n}개`); if (r.left.length === 1) sub = T("So close!", "아깝다, 하나 남았어요!"); }
    pop(head, sub, happy);
    E.fx.message(!happy ? (s.total ? `TOTAL ${s.total}` : "") : !first ? "SPARE!" : ["", "STRIKE!", "DOUBLE!!", "TURKEY!!!"][run] || `${run} STRIKES!!!`, happy ? 1 : 0);
    if (happy) party(happy, run);
    const sameFrame = !s.over && s.frames[s.current].balls.length > 0;
    next = () => {
      if (sameFrame) { left = clear ? ALL : r.left; return startTurn(true); }
      const i = players.findIndex((_, k) => !scoreCard(players[(turn + 1 + k) % players.length].rolls).over);
      if (i < 0) return end();
      turn = (turn + 1 + i) % players.length;
      startTurn(false);
    };
    const show = clear && first && !p.bot;                                   // strikes get a replay
    timer = setTimeout(() => {
      if (!show || !E.playBack(() => { timer = setTimeout(press, 350); })) return press();
      step = "replay"; $("pop").hidden = true; button();
    }, happy ? 2300 + happy * 200 : 1900);
  }

  /* ---------- Show ---------- */
  function pop(head, sub, happy) {
    const letters = [...head].map((c, i) => `<i style="--i:${i}">${c === " " ? "&nbsp;" : c}</i>`).join("");
    $("pop").innerHTML = `${happy > 1 ? "<em></em>" : ""}<b aria-label="${head}">${letters}</b>${sub ? `<span>${sub}</span>` : ""}`;
    $("pop").className = `pop${happy ? " happy" : ""}${head.length > 7 ? " long" : ""}`; $("pop").hidden = false; say("");
  }
  function party(level, run) {
    E.fx.celebrate(level); E.cheer(level);
    E.tune(level > 1 ? [[3, 0, 1], [7, 1, 1], [10, 2, 1], [15, 3, 3], [10, 5, 1], [15, 6, 5]] : [[3, 0, 1], [10, 1, 1], [15, 2, 3]]);
    if (calm) return;
    const box = $("confetti"), w = box.clientWidth, h = box.clientHeight;
    for (let i = 0; i < level * 28; i++) {
      const el = document.createElement("i"), bird = run === 3 && i % 5 === 0, x = w * (0.2 + Math.random() * 0.6), dx = (Math.random() - 0.5) * w * 1.1;
      if (bird) { el.textContent = "🦃"; el.className = "bird"; } else el.style.background = ["#ffd36b", "#5cc6d6", "#e5432d", "#fff", "#7ad17a"][i % 5];
      box.append(el);
      el.animate([{ transform: `translate(${x}px, ${h * 0.45}px) rotate(0)` }, { transform: `translate(${x + dx * 0.6}px, ${h * (0.02 + Math.random() * 0.25)}px) rotate(300deg)`, offset: 0.3, easing: "ease-in" },
        { transform: `translate(${x + dx}px, ${h + 20}px) rotate(${800 + Math.random() * 500}deg)` }], { duration: 1500 + Math.random() * 1100, easing: "ease-out" }).onfinish = () => el.remove();
    }
  }

  function button() {
    btn.textContent = step === "place" ? T("1. Set direction", "① 방향 잡기") : step === "dir" ? T("2. Stop the arrow!", "② 화살표 멈추기!") : step === "power" ? T("3. Throw!", "③ 던지기!")
      : step === "after" ? T("Next", "다음") : step === "replay" ? T("Skip", "건너뛰기") : step === "bot" ? T("Computer's turn", "컴퓨터 차례") : T("Rolling…", "굴러가는 중…");
    btn.disabled = !["place", "dir", "power", "after", "replay"].includes(step);
    arena.dataset.step = step;
  }

  /* ---------- Start and end ---------- */
  const best = () => { $("best").textContent = store.best || "-"; };
  function menu() {
    clearTimeout(timer); next = null; step = "menu"; players = [{ name: T("You", "나"), rolls: [] }]; turn = 0; left = ALL; lay = aim = 17.5;
    E.ready(ALL); scene.setGuide(null); E.fx.cool(); E.fx.message(""); card(); best(); say(""); $("pop").hidden = $("meter").hidden = true;
    $("menu-text").innerHTML = `<h3>${T("Ten-frame game", "10프레임 볼링")}</h3><p>${T("Move the ball, stop the arrow, then stop the power bar in the green.", "공을 옮기고, 흔들리는 화살표를 멈춘 뒤, 힘 막대를 초록 구간에서 멈추세요.")}</p>`;
    $("menu").hidden = false; button();
  }
  function start(kind) {
    E.audioOn();
    const P = (name, bot) => ({ name, bot, rolls: [] });
    players = kind === "bot" ? [P(T("You", "나")), P("WAVE Bot", true)] : kind === "two" ? [P(T("Player 1", "선수 1")), P(T("Player 2", "선수 2"))] : [P(T("You", "나"))];
    turn = 0; lay = 17.5; $("menu").hidden = true;
    arena.scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" });
    startTurn(false);
  }
  const LEVEL = [[60, "Low flow", "갈수량급"], [100, "Normal flow", "평수량급"], [140, "High flow", "풍수량급"], [190, "Flood stage", "홍수위 돌파"], [301, "Beyond the design flood", "계획홍수량 초과"]];
  function end() {
    step = "over"; card();
    const sc = players.map((p) => scoreCard(p.rolls).total), mine = players.length === 2 && !players[1].bot ? 0 : sc[0], record = mine > store.best;
    if (record) store.best = mine;
    best();
    const top = Math.max(...sc), shown = players[1]?.bot ? 0 : sc.indexOf(top), grade = LEVEL.find(([lim]) => sc[shown] < lim), x = players[shown].rolls;   // against the computer, the person's own figures
    const head = players.length === 1 ? T(`${sc[0]} points`, `${sc[0]}점`) : sc[0] === sc[1] ? T("It's a tie!", "무승부!") : players[1].bot ? (sc[0] > sc[1] ? T("You win!", "이겼습니다!") : T("The computer wins", "컴퓨터가 이겼습니다")) : T(`${players[sc.indexOf(top)].name} wins!`, `${players[sc.indexOf(top)].name} 승리!`);
    const marks = scoreCard(x).frames.flatMap((f) => f.marks);
    $("menu-text").innerHTML = `<h3>${head}</h3>${players.length > 1 ? `<p class="vs">${sc[0]} : ${sc[1]}</p>` : ""}<p><b>${T(grade[1], grade[2])}</b> · ${T("strikes", "스트라이크")} ${marks.filter((m) => m === "X").length}, ${T("spares", "스페어")} ${marks.filter((m) => m === "/").length}</p>${record ? `<p class="rec">${T("New personal best!", "최고 기록 경신!")}</p>` : ""}`;
    E.fx.message(head, 1); $("pop").hidden = true; $("menu").hidden = false; button();
    if (record || (players[1]?.bot && sc[0] > sc[1])) party(4, 0);
  }

  /* ---------- Input ---------- */
  const move = (d) => { if (step === "place") { lay = Math.min(LAY[1], Math.max(LAY[0], lay + d)); aim = lay; place(); } };
  btn.addEventListener("pointerdown", (e) => { if (document.body.classList.contains("gaming") && e.button === 0 && !btn.disabled) main(); });
  btn.addEventListener("click", (e) => { if (document.body.classList.contains("gaming") && e.detail === 0) main(); });   // keyboard and screen readers
  document.querySelectorAll("[data-kind]").forEach((b) => b.addEventListener("click", () => start(b.dataset.kind)));
  document.querySelectorAll("[data-spin]").forEach((b) => b.addEventListener("click", () => { if (step === "place") { hook = +b.dataset.spin; spin(); } }));
  document.querySelectorAll("[data-move]").forEach((b) => b.addEventListener("click", () => move(+b.dataset.move)));
  $("quit").addEventListener("click", menu);
  document.addEventListener("keydown", (e) => {
    if (!document.body.classList.contains("gaming") || step === "menu" || step === "over") return;
    const other = e.target.closest?.("a, input, summary, button:not(#throw)");
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") { if (step === "place") { e.preventDefault(); move(e.key === "ArrowLeft" ? 0.5 : -0.5); } }
    else if ((e.key === " " || e.key === "Enter") && !other) { e.preventDefault(); if (!e.repeat) main(); }
  });
  document.addEventListener("keyup", (e) => { if (e.key === " " && e.target === btn && document.body.classList.contains("gaming")) e.preventDefault(); });

  return { press, tick, button, drag: (d) => move(-d * 45), open: menu, close() { clearTimeout(timer); next = null; step = "menu"; scene.setGuide(null); $("menu").hidden = $("pop").hidden = $("meter").hidden = true; } };
}
