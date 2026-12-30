/* Background music for the bowling game, written for this page (no samples, no audio files).
   124 beats a minute, C major / A minor. Each part is played once into a 4-bar buffer when the game opens;
   the buffers are then lined up as a song, and more parts join in after strikes. */
const BPM = 124, S16 = 60 / BPM / 4, BARS = 4, LEN = BARS * 16 * S16, TAIL = 1.6, RATE = 44100;
const hz = (m) => 440 * 2 ** ((m - 69) / 12);

/* ---------- Notes ---------- */
const CHORDS = {
  A: [[53, 57, 60, 64, 67], [55, 59, 62, 64, 69], [52, 55, 59, 62, 67], [57, 60, 64, 67, 71]],       // Fmaj9  G6/9  Em7  Am9
  B: [[50, 57, 60, 65, 69], [55, 59, 62, 65, 69], [52, 55, 60, 62, 67], [57, 61, 64, 67, 69]],       // Dm7  G9  C6/9  A7
  C: [[50, 57, 60, 65, 69], [52, 59, 62, 67, 71], [53, 57, 60, 67, 69], [55, 60, 62, 65, 71]]        // Dm7  Em7  F6/9  G7
};
const ROOTS = { A: [41, 43, 40, 45], B: [38, 43, 36, 45], C: [38, 40, 41, 43] };
// Melody bars: [16th, note, length in 16ths]
const M1 = [[0, 76, 2], [3, 76, 2], [6, 79, 2], [8, 81, 3], [12, 79, 2], [14, 76, 2]], M2 = [[0, 74, 2], [3, 74, 2], [6, 76, 2], [8, 79, 5]];
const LEADS = {
  hook1: [M1, M2, [[0, 74, 2], [3, 74, 2], [6, 76, 2], [8, 79, 3], [12, 76, 2], [14, 74, 2]], [[0, 72, 3], [4, 74, 2], [6, 76, 5], [12, 69, 2], [14, 72, 2]]],
  hook2: [M1, M2, [[0, 79, 2], [3, 79, 2], [6, 81, 2], [8, 83, 3], [12, 81, 2], [14, 79, 2]], [[0, 81, 10], [12, 76, 2], [14, 79, 2]]],
  high1: [[[0, 81, 6], [6, 77, 2], [8, 76, 4], [12, 77, 4]], [[0, 74, 6], [6, 79, 2], [8, 83, 7]], [[0, 84, 6], [6, 83, 2], [8, 79, 4], [12, 76, 4]], [[0, 81, 6], [6, 79, 2], [8, 76, 4], [12, 73, 4]]],
  high2: [[[0, 81, 6], [6, 77, 2], [8, 76, 4], [12, 77, 4]], [[0, 79, 6], [6, 83, 9]], [[0, 84, 4], [4, 81, 4], [8, 84, 4], [12, 86, 4]], [[0, 86, 8], [8, 83, 4], [12, 79, 4]]]
};
const SONG = [                                                 // chord set, melody, drums, extra strings
  ["A", null, "beat"], ["A", null, "fill"], ["A", "hook1", "beat"], ["A", "hook2", "fill"],
  ["B", null, "beat", 1], ["C", null, "fill", 1], ["B", "high1", "beat", 1], ["C", "high2", "fill", 1],
  ["A", "hook1", "beat"], ["A", "hook2", "fill"], ["A", null, "soft"], ["A", null, "rise"],
  ["A", "hook1", "beat", 1], ["A", "hook2", "fill", 1], ["B", "high1", "beat", 1], ["C", "high2", "rise", 1]
];

/* ---------- One part into one buffer ---------- */
function studio(ch) {
  const c = new OfflineAudioContext(ch, Math.ceil((LEN + TAIL) * RATE), RATE);
  const noise = c.createBuffer(1, RATE * 2, RATE), d = noise.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const at = (bar, step) => (bar * 16 + step + (step % 2 ? 0.14 : 0)) * S16;                       // a little swing
  const node = (make, set, to) => { const n = c[make](); for (const k in set) if (n[k] instanceof AudioParam) n[k].value = set[k]; else n[k] = set[k]; if (to) n.connect(to); return n; };
  const env = (t, peak, a, len, to) => { const g = node("createGain", { gain: 0 }, to); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.setTargetAtTime(0, t + a, len / 3.5); return g; };
  const osc = (type, f, t, len, to, detune = 0) => { const o = node("createOscillator", { type, detune }, to); o.frequency.value = f; o.start(t); o.stop(t + len); return o; };
  const hit = (t, len, to) => { const s = node("createBufferSource", { buffer: noise }, to); s.start(t, Math.random()); s.stop(t + len); };
  // Sidechain: everything ducks under the kick
  const pump = (depth) => { const g = node("createGain", {}, c.destination); for (let b = 0; b < BARS * 4; b++) { const t = b * 4 * S16; g.gain.setValueAtTime(1 - depth, t); g.gain.setTargetAtTime(1, t + 0.05, 0.075); } return g; };
  const room = (wet, secs, to) => {
    const n = Math.floor(RATE * secs), ir = c.createBuffer(2, n, RATE);
    for (let k = 0; k < 2; k++) { const x = ir.getChannelData(k); let y = 0; for (let i = 0; i < n; i++) { y += 0.45 * ((Math.random() * 2 - 1) * (1 - i / n) ** 3 - y); x[i] = y; } }
    const into = node("createGain", {}, to), v = node("createConvolver", { buffer: ir }), g = node("createGain", { gain: wet }, to); into.connect(v).connect(g); return into;
  };
  return { c, at, node, env, osc, hit, pump, room };
}

function drums(kind) {
  const s = studio(2), out = s.node("createGain", { gain: 0.9 }, s.c.destination), soft = kind === "soft", air = s.room(0.22, 0.5, out);
  const kick = (t, v = 1) => { const g = s.env(t, v, 0.002, 0.34, out), o = s.osc("sine", 50, t, 0.45, g); o.frequency.setValueAtTime(190, t); o.frequency.exponentialRampToValueAtTime(50, t + 0.075); s.hit(t, 0.02, s.node("createBiquadFilter", { type: "highpass", frequency: 2500 }, s.env(t, v * 0.3, 0.001, 0.012, out))); };
  const clap = (t, v) => { for (const d of [0, 0.011, 0.022]) s.hit(t + d, 0.3, s.node("createBiquadFilter", { type: "bandpass", frequency: 1700, Q: 0.9 }, s.env(t + d, v * (d > 0.02 ? 1 : 0.5), 0.001, d > 0.02 ? 0.2 : 0.03, air))); };
  const hat = (t, v, len, pan) => s.hit(t, len + 0.05, s.node("createBiquadFilter", { type: "highpass", frequency: 8200 }, s.env(t, v, 0.001, len, s.node("createStereoPanner", { pan }, out))));
  const tom = (t, f, v) => { const o = s.osc("sine", f, t, 0.35, s.env(t, v, 0.002, 0.25, air)); o.frequency.setValueAtTime(f * 1.7, t); o.frequency.exponentialRampToValueAtTime(f, t + 0.06); };
  for (let b = 0; b < BARS; b++) {
    const last = b === BARS - 1;
    for (let i = 0; i < 4; i++) if (!soft && !(last && i === 3 && kind === "rise")) kick(s.at(b, i * 4));
    if (!soft) { clap(s.at(b, 4), 0.85); clap(s.at(b, 12), 0.85); if (b % 2) kick(s.at(b, 11), 0.55); }
    for (let i = 0; i < 16; i++) hat(s.at(b, i), i % 4 === 2 ? 0.62 : [0.27, 0.11, 0, 0.19][i % 4], i % 4 === 2 ? 0.14 : 0.035, i % 2 ? 0.35 : -0.15);
    if (soft) for (const i of [4, 12]) s.hit(s.at(b, i), 0.1, s.node("createBiquadFilter", { type: "bandpass", frequency: 2600, Q: 3 }, s.env(s.at(b, i), 0.4, 0.001, 0.05, air)));
    if (last && kind === "fill") [[10, 190], [12, 190], [13, 150], [14, 150], [15, 110]].forEach(([i, f]) => tom(s.at(b, i), f, 0.5));
  }
  if (kind === "rise") {
    for (let i = 0; i < 32; i++) if (i < 16 ? i % 2 === 0 : true) clap(s.at(2, i), 0.1 + 0.4 * (i / 32));
    const f = s.node("createBiquadFilter", { type: "bandpass", frequency: 500, Q: 1.4 }, s.env(LEN / 2, 0.0001, 0.01, 0.1, out)), g = s.node("createGain", { gain: 0 }, out), n = s.node("createBiquadFilter", { type: "bandpass", frequency: 500, Q: 1.4 }, g); f.disconnect();
    n.frequency.setValueAtTime(500, LEN / 2); n.frequency.exponentialRampToValueAtTime(7000, LEN); g.gain.setValueAtTime(0, LEN / 2); g.gain.linearRampToValueAtTime(0.3, LEN); g.gain.setTargetAtTime(0, LEN, 0.02); s.hit(LEN / 2, 1, n); s.hit(LEN / 2 + 1, 1, n); s.hit(LEN / 2 + 2, 1, n); s.hit(LEN / 2 + 3, 1, n);
  }
  return s.c.startRendering();
}

function bass(set) {
  const s = studio(1), out = s.pump(0.55);
  const line = [[0, 0, 2.6, 1], [3, 0, 1, 0.7], [4, 12, 1.6, 0.85], [6, 0, 1.6, 0.9], [8, 0, 1.6, 1], [10, 12, 1.4, 0.85], [11, 0, 1, 0.6], [12, 12, 1.6, 0.85], [14, 7, 1.6, 0.8]];
  ROOTS[set].forEach((root, b) => line.forEach(([i, up, len, v]) => {
    let m = root + up; if (i === 14 && b < 3) m = ROOTS[set][b + 1] + (ROOTS[set][b + 1] > root ? -2 : 2) + 12 * (up > 11);      // step toward the next chord
    if (i === 14 && b < 3 && ![0, 2, 4, 5, 7, 9, 11].includes(m % 12)) m += 1;
    const t = s.at(b, i), d = len * S16, g = s.env(t, 0.42 * v, 0.004, d * 2, out), f = s.node("createBiquadFilter", { type: "lowpass", Q: 5 }, g);
    f.frequency.setValueAtTime(1500 * v, t); f.frequency.exponentialRampToValueAtTime(260, t + 0.16);
    s.osc("sawtooth", hz(m), t, d + 0.12, f); s.osc("square", hz(m), t, d + 0.12, f, 6);
    s.osc("sine", hz(m), t, d + 0.12, s.env(t, 0.42 * v, 0.004, d * 2, out));
  }));
  return s.c.startRendering();
}

function chords(set) {                                         // piano-like stabs over a quiet pad
  const s = studio(2), out = s.room(0.35, 1.3, s.pump(0.6));
  CHORDS[set].forEach((notes, b) => {
    for (const [i, len, v] of [[0, 3, 1], [3, 2, 0.75], [6, 3, 0.9], [10, 2, 0.8], [13, 2, 0.7]]) notes.forEach((m, k) => {
      const t = s.at(b, i) + k * 0.002, f = s.node("createBiquadFilter", { type: "lowpass", Q: 1 }, s.env(t, 0.075 * v, 0.003, len * S16 * 1.7, s.node("createStereoPanner", { pan: (k - 2) * 0.22 }, out)));
      f.frequency.setValueAtTime(4200 * v, t); f.frequency.exponentialRampToValueAtTime(700, t + 0.28);
      s.osc("sawtooth", hz(m + 12), t, len * S16 + 0.4, f, -5); s.osc("triangle", hz(m + 12), t, len * S16 + 0.4, f, 5); s.osc("sine", hz(m + 24), t, 0.3, f);
    });
    const t = s.at(b, 0), f = s.node("createBiquadFilter", { type: "lowpass", frequency: 1100 }, s.node("createGain", { gain: 1 }, out));
    notes.forEach((m) => { const g = s.node("createGain", { gain: 0 }, f); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.022, t + 0.12); g.gain.setValueAtTime(0.022, t + 15 * S16); g.gain.linearRampToValueAtTime(0, t + 17 * S16); for (const e of [-9, 8]) s.osc("sawtooth", hz(m + 12), t, 17 * S16, g, e); });
  });
  return s.c.startRendering();
}

function guitar(set) {                                         // muted funk strum
  const s = studio(2), out = s.room(0.12, 0.6, s.node("createStereoPanner", { pan: -0.4 }, s.pump(0.3)));
  CHORDS[set].forEach((notes, b) => { for (const [i, v, len] of [[2, 1, 0.09], [3, 0.4, 0.03], [5, 0.7, 0.05], [7, 0.45, 0.03], [8, 0.35, 0.03], [10, 1, 0.09], [11, 0.4, 0.03], [13, 0.75, 0.05], [15, 0.6, 0.04]]) notes.slice(2).forEach((m, k) => {
    const t = s.at(b, i) + k * 0.004, f = s.node("createBiquadFilter", { type: "bandpass", frequency: 2300, Q: 0.8 }, s.env(t, 0.15 * v, 0.001, len, out));
    s.osc("sawtooth", hz(m + 12), t, len + 0.1, f); s.osc("square", hz(m + 24), t, len + 0.1, f, 4);
  }); });
  return s.c.startRendering();
}

function lead(name) {
  const s = studio(2), out = s.room(0.3, 1.1, s.pump(0.25)), echo = s.node("createDelay", { delayTime: 3 * S16 }, s.node("createGain", { gain: 0.3 }, s.node("createStereoPanner", { pan: 0.5 }, out))), high = name.startsWith("high");
  LEADS[name].forEach((bar, b) => bar.forEach(([i, m, len]) => {
    const t = s.at(b, i), d = len * S16, g = s.node("createGain", { gain: 0 }, out); g.connect(echo);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.13, t + 0.008); g.gain.setTargetAtTime(0.075, t + 0.02, 0.12); g.gain.setTargetAtTime(0, t + d * 0.92, 0.05);
    const f = s.node("createBiquadFilter", { type: "lowpass", Q: 1.5 }, g); f.frequency.setValueAtTime(high ? 6200 : 5200, t); f.frequency.setTargetAtTime(high ? 3000 : 2100, t, 0.14);
    for (const e of [-11, 0, 11]) { const o = s.osc("sawtooth", hz(m), t, d + 0.4, f, e); if (len > 4) { const w = s.node("createOscillator", { frequency: 5.5 }), k = s.node("createGain", { gain: 0 }, o.detune); k.gain.setValueAtTime(0, t + 0.25); k.gain.linearRampToValueAtTime(14, t + 0.5); w.connect(k); w.start(t); w.stop(t + d + 0.4); } }
    if (!high) s.osc("square", hz(m - 12), t, d + 0.4, f);
  }));
  return s.c.startRendering();
}

function strings(set) {                                        // disco strings: long high notes with a run into the next bar
  const s = studio(2), out = s.room(0.5, 1.5, s.pump(0.45)), f = s.node("createBiquadFilter", { type: "lowpass", frequency: 5200 }, s.node("createBiquadFilter", { type: "highpass", frequency: 500 }, out));
  const note = (m, t, d, v) => { const g = s.node("createGain", { gain: 0 }, f); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + Math.min(0.09, d / 3)); g.gain.setValueAtTime(v, t + d * 0.85); g.gain.linearRampToValueAtTime(0, t + d + 0.08); [-13, -4, 5, 12].forEach((e) => s.osc("sawtooth", hz(m), t, d + 0.1, g, e)); };
  CHORDS[set].forEach((n, b) => { for (const m of [n[3] + 12, n[4] + 12]) note(m, s.at(b, 0), 11 * S16, 0.028); [n[2] + 12, n[3] + 12, n[4] + 12, n[2] + 24].forEach((m, i) => note(m, s.at(b, 12 + i), S16 * 0.9, 0.036)); });
  return s.c.startRendering();
}

/* ---------- Player ---------- */
const PARTS = [["beat", () => drums("beat")], ["bassA", () => bass("A")], ["chA", () => chords("A")], ["gtA", () => guitar("A")], ["fill", () => drums("fill")], ["hook1", () => lead("hook1")], ["hook2", () => lead("hook2")],
  ["bassB", () => bass("B")], ["chB", () => chords("B")], ["gtB", () => guitar("B")], ["stB", () => strings("B")], ["bassC", () => bass("C")], ["chC", () => chords("C")], ["gtC", () => guitar("C")], ["stC", () => strings("C")],
  ["high1", () => lead("high1")], ["high2", () => lead("high2")], ["soft", () => drums("soft")], ["rise", () => drums("rise")], ["stA", () => strings("A")]];
export const LEVELS = { drums: 0.72, bass: 0.36, chords: 1.75, guitar: 1.3, lead: 0.95, strings: 1.6 };

export function createMusic() {
  const buf = {};
  let ac = null, bus = null, tone = null, group = {}, live = [], want = false, playing = false, block = 0, at = 0, timer = 0, building = null, hot = 0;
  // Parts are made one after another, the ones the song opens with first
  const build = () => building ||= (async () => { for (const [name, make] of PARTS) { buf[name] = await make(); if (name === "fill") kick(); } })().catch((e) => { console.warn("music", e); });
  function kick() { if (want && !playing && ac && buf.fill) { playing = true; block = 0; at = ac.currentTime + 0.08; bus.gain.cancelScheduledValues(0); bus.gain.setValueAtTime(0.0001, at); bus.gain.linearRampToValueAtTime(0.38, at + 0.25); line(); timer = setInterval(line, 300); } }
  function play(name, to, t) { if (!buf[name]) return; const s = ac.createBufferSource(); s.buffer = buf[name]; s.connect(group[to]); s.start(t); live.push(s); s.onended = () => { live = live.filter((x) => x !== s); }; }
  function line() {
    if (!playing || ac.state !== "running") return;
    if (at < ac.currentTime - 0.05) at = ac.currentTime + 0.05;                 // the tab was asleep
    while (at < ac.currentTime + 0.9) {
      let [set, tune, beat, high] = SONG[block % SONG.length];
      if (hot > 0) { hot--; high = 1; if (!tune) tune = set === "A" ? (block % 2 ? "hook2" : "hook1") : set === "B" ? "high1" : "high2"; if (beat === "soft") beat = "beat"; }
      if (!buf["bass" + set]) set = "A";
      play(buf[beat] ? beat : "beat", "drums", at); if (beat !== "soft") play("bass" + set, "bass", at);
      play("ch" + set, "chords", at); play("gt" + set, "guitar", at); if (tune && buf[tune] && (set !== "A" || tune.startsWith("hook"))) play(tune, "lead", at); if (high) play("st" + set, "strings", at);
      block++; at += LEN;
    }
  }
  return {
    build,
    start(ctx) {
      want = true;
      if (!ac) {
        ac = ctx; bus = ac.createGain(); tone = ac.createBiquadFilter(); tone.type = "lowpass"; tone.frequency.value = 19000; tone.Q.value = 0.8;
        const comp = ac.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 3; comp.attack.value = 0.006; comp.release.value = 0.16;
        for (const k in LEVELS) { group[k] = ac.createGain(); group[k].gain.value = LEVELS[k]; group[k].connect(tone); }
        tone.connect(comp).connect(bus).connect(ac.destination);
      }
      build(); kick();
    },
    stop() {
      want = false; if (!playing) return;
      playing = false; clearInterval(timer);
      bus.gain.cancelScheduledValues(ac.currentTime); bus.gain.setTargetAtTime(0, ac.currentTime, 0.12);
      const old = live; live = []; old.forEach((s) => { try { s.stop(ac.currentTime + 0.6); } catch (e) {} });
    },
    // Under water while the pins fall in slow motion, then wide open again
    dip(on) { if (playing) { tone.frequency.cancelScheduledValues(ac.currentTime); tone.frequency.setTargetAtTime(on ? 420 : 19000, ac.currentTime, on ? 0.05 : 0.12); } },
    lift(blocks) { hot = Math.max(hot, blocks); },             // melody and strings for the next blocks
    beat() { return playing ? Math.max(0, (ac.currentTime - (at - LEN)) / (S16 * 4) + 64) : null; },
    next16() { if (!playing) return null; const t = ac.currentTime + 0.01, g = at - LEN; return g + Math.ceil((t - g) / S16) * S16; },
    get playing() { return playing; }, parts: buf
  };
}
