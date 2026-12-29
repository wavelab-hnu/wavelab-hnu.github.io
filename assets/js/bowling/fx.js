/* Game-mode show on top of scene.js: neon hall, glow (bloom), lane reflections, LED screen, particles, fireworks, lasers.
   Quality: 3 = everything, 2 = no live floor reflection, light shafts or speed blur, 1 = also no glow,
   0 = also no reflections, neighbouring pins or side lights, fewer particles, lower resolution.
   It steps down by itself on slow devices. The realistic materials and lights are in realism.js. */
import * as THREE from "../../vendor/bowling/three.mjs";
import { nightEnvironment, createSet, createDust, createFloor, speedBlur } from "./realism.js";
import { LANE_W, GUTTER_W, HEAD_Z, DECK_END, BALL_R } from "./sim.js";

const MAX = 1400;
const TRAIL = 26;
const rand = (a, b) => a + Math.random() * (b - a);

export function createFx(ctx, calm) {
  const { scene, renderer, cam, pins, ball, pinGeo, pinMat, laneMat } = ctx;
  const hall = new THREE.Group(); hall.visible = false; scene.add(hall);
  const add = (geo, material, x, y, z, parent = hall) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); parent.add(m); return m; };
  const glow = (color, opacity = 1) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
  const hdr = (h, s, l, k) => new THREE.Color().setHSL(h, s, l).multiplyScalar(k);
  let on = false, quality = 3, time = 0, party = 0, partyFull = 0, fire = 0, shake = 0, ballLive = false, drop = -1;

  /* ---------- Hall: floor, neighbouring lanes, lights ---------- */
  const dark = new THREE.MeshStandardMaterial({ color: 0x0d0a1e, roughness: 0.45 });
  add(new THREE.BoxGeometry(14, 0.1, 5.2), new THREE.MeshStandardMaterial({ color: 0x3a2560, roughness: 0.35 }), 0, -0.075, 2.6);
  add(new THREE.BoxGeometry(14, 0.1, 21), dark, 0, -0.26, -10.4);
  const sideLane = new THREE.MeshStandardMaterial({ color: 0x8a6238, roughness: 0.35 });
  const offs = [-6.21, -4.14, -2.07, 2.07, 4.14, 6.21];
  const crowd = new THREE.InstancedMesh(ctx.farPin, pinMat, 60), m4 = new THREE.Matrix4();
  offs.forEach((x, k) => {
    add(new THREE.BoxGeometry(LANE_W, 0.06, -DECK_END), sideLane, x, -0.05, DECK_END / 2);
    pins.forEach((p, i) => crowd.setMatrixAt(k * 10 + i, m4.makeTranslation(x + p.home.x, -0.02, p.home.z)));
  });
  hall.add(crowd);
  add(new THREE.BoxGeometry(14, 1.2, 0.1), dark, 0, 0.45, -20.9);
  const set = createSet(hall), floor = createFloor(hall, offs);
  let env = null, rush = 0, blur = null;
  const pink = new THREE.PointLight(0xff3da8, 9, 9, 1.6), cyan = new THREE.PointLight(0x2fd8ff, 9, 9, 1.6), ballLight = new THREE.PointLight(0x5cc6d6, 0, 5, 1.7);
  pink.position.set(-1.5, 1.1, HEAD_Z + 1.2); cyan.position.set(1.5, 1.1, HEAD_Z + 1.2);
  hall.add(pink, cyan, ballLight);

  // Rows of light tubes; colour runs along them and flares up where the ball is
  const N = 26, edge = LANE_W / 2 + GUTTER_W + 0.04;
  const rows = [[-edge, 0.07, 0.035], [edge, 0.07, 0.035], [-1.7, 2.75, 0.07], [1.7, 2.75, 0.07], [-3.9, 2.4, 0.07], [3.9, 2.4, 0.07]];
  const tubes = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.03, 0.62), new THREE.MeshBasicMaterial({ fog: false }), N * rows.length);
  rows.forEach(([x, y, w], r) => { for (let i = 0; i < N; i++) { m4.makeScale(w, 1, 1).setPosition(x, y, -0.4 - i * 0.755); tubes.setMatrixAt(r * N + i, m4); tubes.setColorAt(r * N + i, new THREE.Color(0)); } });
  tubes.instanceColor.setUsage(THREE.DynamicDrawUsage); tubes.frustumCulled = false; hall.add(tubes);
  const tint = new THREE.Color();
  function lightTubes() {
    const speed = party > 0 ? 1.5 : 0.12, z = ball.position.z;
    rows.forEach((row, r) => {
      for (let i = 0; i < N; i++) {
        const zi = -0.4 - i * 0.755, chase = 0.5 + 0.5 * Math.sin(i * 0.55 + time * (party > 0 ? 9 : 1.6) + r);
        const near = ballLive ? Math.exp(-((zi - z) ** 2) / 1.6) : 0;
        const hue = party > 0 ? (i / N * 1.5 + time * speed) % 1 : fire > 1 ? 0.03 + 0.05 * chase : 0.52 + 0.36 * (0.5 + 0.5 * Math.sin(i * 0.12 - time * 0.5 + (r % 2) * 1.6));
        tint.setHSL(hue, 1, 0.5).multiplyScalar((r < 2 ? 0.7 : 0.45) + chase * (party > 0 ? 1.8 : 0.55) + near * 2.5);
        tubes.setColorAt(r * N + i, tint);
      }
    });
    tubes.instanceColor.needsUpdate = true;
  }

  /* ---------- Reflections: copies below the lane, seen through a slightly clear surface ---------- */
  const mirror = new THREE.Group(); mirror.scale.y = -1; hall.add(mirror);
  const twins = pins.map(() => { const m = new THREE.Mesh(pinGeo, pinMat); mirror.add(m); return m; });
  const ballTwin = new THREE.Mesh(ball.geometry, ball.material); mirror.add(ballTwin);
  function reflect() {
    const copy = (a, b, r) => { a.visible = b.visible && b.position.y > r - 0.02 && Math.abs(b.position.x) < LANE_W / 2; a.position.copy(b.position); a.quaternion.copy(b.quaternion); };
    pins.forEach((p, i) => copy(twins[i], p.mesh, 0));
    copy(ballTwin, ball, BALL_R);
  }

  /* ---------- LED screen ---------- */
  const led = document.createElement("canvas"); led.width = 1024; led.height = 200;
  const g = led.getContext("2d"), ledTex = new THREE.CanvasTexture(led); ledTex.colorSpace = THREE.SRGBColorSpace;
  const frame = add(new THREE.BoxGeometry(3.7, 0.74, 0.1), new THREE.MeshStandardMaterial({ color: 0x15102b, roughness: 0.4 }), 0, 1.42, -17.56);
  const screen = add(new THREE.PlaneGeometry(3.56, 0.66), new THREE.MeshBasicMaterial({ map: ledTex, fog: false, color: new THREE.Color(0.8, 0.8, 0.8) }), 0, 1.42, -17.49);
  let msg = "", msgHot = 0, msgT = 0, ledClock = 1;
  function drawLed() {
    const w = 1024, h = 200;
    g.fillStyle = "#070316"; g.fillRect(0, 0, w, h);
    if (msgHot) {
      const gr = g.createLinearGradient(0, 0, w, 0), s = (time * 0.6) % 1;
      for (let i = 0; i <= 6; i++) gr.addColorStop(i / 6, `hsl(${(i / 6 + s) * 360}, 90%, 32%)`);
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.fillStyle = "rgba(255,255,255,.16)";
      for (let i = -2; i < 16; i++) { const x = i * 90 + (time * 160) % 90; g.beginPath(); g.moveTo(x, h); g.lineTo(x + 40, h); g.lineTo(x + 110, 0); g.lineTo(x + 70, 0); g.fill(); }
    } else {
      g.lineWidth = 5;
      for (let k = 0; k < 3; k++) { g.strokeStyle = ["#0e8a9c", "#5cc6d6", "#a23dff"][k]; g.beginPath(); for (let x = 0; x <= w; x += 16) g.lineTo(x, h * 0.62 + Math.sin(x * 0.011 * (k + 1) + time * (1.4 + k * 0.6)) * (34 - k * 8)); g.stroke(); }
    }
    for (let i = 0; i < 52; i++) { g.fillStyle = (i + Math.floor(time * (msgHot ? 9 : 3))) % 3 ? "#3b2a66" : "#ffd36b"; for (const y of [8, h - 8]) { g.beginPath(); g.arc(10 + i * 19.7, y, 5, 0, 7); g.fill(); } }
    const text = msg || "WAVE Lab", k = 1 + (msgHot ? 0.35 * Math.exp(-msgT * 6) + 0.03 * Math.sin(time * 7) : 0);
    g.save(); g.translate(w / 2, h / 2 + 6); g.scale(k, k); g.textAlign = "center"; g.textBaseline = "middle";
    let size = 118; do { g.font = `900 ${size}px Pretendard, sans-serif`; size -= 8; } while (g.measureText(text).width > w * 0.7);
    g.lineWidth = 14; g.lineJoin = "round"; g.strokeStyle = "#070316"; g.strokeText(text, 0, 0); g.fillStyle = msgHot ? "#fff3b8" : "#fff"; g.fillText(text, 0, 0); g.restore();
    ledTex.needsUpdate = true;
  }
  const message = (text, hot = 0) => { msg = text; msgHot = hot; msgT = 0; ledClock = 1; };

  /* ---------- Particles ---------- */
  const P = { pos: new Float32Array(MAX * 3), col: new Float32Array(MAX * 3), size: new Float32Array(MAX), vel: new Float32Array(MAX * 3), life: new Float32Array(MAX), span: new Float32Array(MAX), base: new Float32Array(MAX), grav: new Float32Array(MAX), drag: new Float32Array(MAX), tint: new Float32Array(MAX * 3) };
  const geo = new THREE.BufferGeometry();
  for (const [n, a, k] of [["position", P.pos, 3], ["color", P.col, 3], ["size", P.size, 1]]) geo.setAttribute(n, new THREE.BufferAttribute(a, k).setUsage(THREE.DynamicDrawUsage));
  const pMat = new THREE.ShaderMaterial({
    uniforms: { k: { value: 500 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexColors: true,
    vertexShader: "attribute float size; uniform float k; varying vec3 c; void main(){ c = color; vec4 p = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_PointSize = min(size * k / max(.2, -p.z), 260.); }",
    fragmentShader: "varying vec3 c; void main(){ float d = length(gl_PointCoord - .5) * 2.; float a = pow(max(0., 1. - d), 1.8); gl_FragColor = vec4(c * a, 1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}"
  });
  const cloud = new THREE.Points(geo, pMat); cloud.frustumCulled = false; hall.add(cloud);
  const dust = createDust(hall, pMat);
  let head = 0, alive = 0;
  function emit(x, y, z, vx, vy, vz, color, size, span, grav = 3, drag = 0.8) {
    const i = head; head = (head + 1) % MAX;
    P.pos.set([x, y, z], i * 3); P.vel.set([vx, vy, vz], i * 3); P.tint.set([color.r, color.g, color.b], i * 3);
    P.base[i] = size; P.life[i] = P.span[i] = span; P.grav[i] = grav; P.drag[i] = drag;
  }
  function stepParticles(dt) {
    const had = alive; alive = 0;
    for (let i = 0; i < MAX; i++) {
      if (P.life[i] <= 0) { P.size[i] = 0; continue; }
      P.life[i] -= dt; alive++;
      const j = i * 3, f = Math.exp(-P.drag[i] * dt), u = Math.max(0, P.life[i] / P.span[i]);
      P.vel[j] *= f; P.vel[j + 1] = P.vel[j + 1] * f - P.grav[i] * dt; P.vel[j + 2] *= f;
      for (let a = 0; a < 3; a++) { P.pos[j + a] += P.vel[j + a] * dt; P.col[j + a] = P.tint[j + a] * Math.min(1, u * 1.6); }
      if (P.pos[j + 1] < 0.01 && P.grav[i] > 0 && Math.abs(P.pos[j]) < LANE_W / 2 && P.pos[j + 2] > DECK_END) { P.pos[j + 1] = 0.01; P.vel[j + 1] *= -0.45; }
      P.size[i] = P.base[i] * (0.35 + 0.65 * u);
    }
    cloud.visible = alive > 0;
    if (alive || had) for (const n of ["position", "color", "size"]) geo.attributes[n].needsUpdate = true;
  }
  const many = (n) => Math.round(n * (quality ? 1 : 0.35));
  function ballBurst(x, y, z, n, speed, hue, spread = 0.08, size = 0.07) {
    for (let i = 0; i < many(n); i++) {
      const a = Math.random() * 6.283, c = rand(-1, 1), s = Math.sqrt(1 - c * c), v = speed * rand(0.55, 1);
      emit(x, y, z, s * Math.cos(a) * v, c * v, s * Math.sin(a) * v, hdr((hue + rand(-spread, spread) + 1) % 1, 1, rand(0.5, 0.65), 1.7), size * rand(0.6, 1.3), rand(0.7, 1.5), 1.5, 2);
    }
  }

  /* ---------- Trail, shock rings, lasers ---------- */
  const tPos = new Float32Array(TRAIL * 6), tCol = new Float32Array(TRAIL * 6), idx = [];
  for (let i = 0; i < TRAIL - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  const tGeo = new THREE.BufferGeometry(); tGeo.setIndex(idx);
  tGeo.setAttribute("position", new THREE.BufferAttribute(tPos, 3)); tGeo.setAttribute("color", new THREE.BufferAttribute(tCol, 3));
  const trail = new THREE.Mesh(tGeo, glow(0xffffff)); trail.material.vertexColors = true; trail.frustumCulled = false; hall.add(trail);
  let past = [], fade = 0;
  const FIRE = [[0.5, 0.5], [0.12, 0.13], [0.02, 0.09], [0.76, 0.86]];           // trail hues: normal, gold, fire, plasma
  function stepTrail(dt) {
    if (ballLive) { past.unshift([ball.position.x, ball.position.z]); if (past.length > TRAIL) past.pop(); fade = 1; } else fade = Math.max(0, fade - dt * 2);
    trail.visible = fade > 0 && past.length > 1;
    if (!trail.visible) return;
    const [h0, h1] = FIRE[fire];
    for (let i = 0; i < TRAIL; i++) {
      const p = past[Math.min(i, past.length - 1)], u = 1 - i / (TRAIL - 1), w = BALL_R * (0.25 + 0.7 * u);
      tPos.set([p[0] - w, 0.012, p[1], p[0] + w, 0.012, p[1]], i * 6);
      tint.setHSL(h0 + (h1 - h0) * u, 1, 0.55).multiplyScalar(u * u * fade * (fire ? 0.32 : 0.13));
      tCol.set([tint.r, tint.g, tint.b, tint.r, tint.g, tint.b], i * 6);
    }
    tGeo.attributes.position.needsUpdate = tGeo.attributes.color.needsUpdate = true;
  }
  const rings = [0, 1, 2].map((i) => { const m = add(new THREE.RingGeometry(0.86, 1, 56), glow(0xffffff), 0, 0.02, HEAD_Z); if (i < 2) m.rotation.x = -Math.PI / 2; m.visible = false; m.userData.t = 9; return m; });
  function ring(i, x, y, z, hue, size, delay = 0) { const r = rings[i]; r.position.set(x, y, z); r.material.color.copy(hdr(hue, 1, 0.55, 1.3)); r.userData.t = -delay; r.userData.size = size; }
  const lasers = Array.from({ length: 10 }, (_, i) => { const m = add(new THREE.CylinderGeometry(0.008, 0.02, 9, 6, 1, true).translate(0, -4.5, 0), glow(0xffffff), (i % 2 ? 1 : -1) * (0.5 + Math.floor(i / 2) * 0.55), 2.7, -18.6); m.visible = false; return m; });

  /* ---------- Fireworks ---------- */
  let shells = [], onShell = () => {};
  function fireworks(n, span) { for (let i = 0; i < n; i++) shells.push({ t: i ? rand(0.1, span) : 0.05, x: rand(-0.95, 0.95), y: rand(0.55, 1.35), hue: Math.random() }); }

  /* ---------- Events ---------- */
  const smoke = new THREE.Color(0.022, 0.02, 0.028);
  function impact(strength, live) {
    if (calm) return;
    const b = ball.position, hue = FIRE[fire][0], z = b.z - BALL_R;
    shake = 0.02 + 0.05 * strength;
    ballLight.intensity = 0.7 + 0.9 * strength;
    ring(0, b.x, 0.02, z, hue, 0.9 + strength); ring(1, b.x, 0.03, z, hue + 0.08, 0.6 + strength * 0.7, 0.09); ring(2, b.x, 0.22, z, hue, 0.5 + strength * 0.8);
    for (let i = 0; i < many(60 + 170 * strength); i++) {
      const a = rand(-1.3, 1.3), v = rand(1, 4.8);
      emit(b.x + rand(-0.05, 0.05), rand(0.05, 0.3), z, Math.sin(a) * v, rand(0.4, 3.4), -Math.cos(a) * v * rand(-0.35, 0.8), hdr((hue + rand(-0.05, 0.08) + 1) % 1, 1, rand(0.5, 0.75), 1.6), rand(0.015, 0.05), rand(0.35, 1.1), 6, 1.4);
    }
    for (let i = 0; i < many(18); i++) { const a = rand(0, 6.283); emit(b.x + Math.cos(a) * 0.12, rand(0.05, 0.3), z + Math.sin(a) * 0.12, Math.cos(a) * rand(0.2, 0.9), rand(0.1, 0.5), Math.sin(a) * rand(0.2, 0.7), smoke, rand(0.35, 0.75), rand(0.9, 1.8), -0.12, 1.6); }
    if (fire > 1 && live) ballBurst(b.x, 0.25, z, 160, 3.2, hue, 0.06, 0.12);
  }
  // level: 1 spare, 2 strike, 3 double, 4 turkey and more
  function celebrate(level) {
    party = partyFull = calm ? 0 : 1.2 + level * 0.7;
    if (calm) return;
    fireworks([0, 3, 7, 11, 18][level], 0.7 + level * 0.5);
    for (let i = 0; i < many(level * 45); i++) emit(rand(-1, 1), rand(0, 0.2), rand(HEAD_Z - 0.6, HEAD_Z + 0.6), rand(-0.3, 0.3), rand(1.2, 3.4), rand(-0.3, 0.3), hdr(Math.random(), 1, 0.6, 1.6), rand(0.02, 0.05), rand(0.9, 2), 1.6, 0.8);
  }

  function update(dt, raw) {
    if (!on) return;
    govern(raw);
    if (!calm) time += dt;
    party = Math.max(0, party - dt); msgT += dt;
    shells = shells.filter((s) => {
      if ((s.t -= dt) > 0) return true;
      ballBurst(s.x, s.y, -16.95, 80, rand(1.1, 1.9), s.hue, 0.05, 0.075); ballBurst(s.x, s.y, -16.95, 16, 0.5, s.hue + 0.5, 0.02, 0.1);
      onShell(); return false;
    });
    if (ballLive && fire && !calm) for (let i = 0; i < many(fire > 1 ? 7 : 3); i++) {
      const b = ball.position, h = FIRE[fire];
      emit(b.x + rand(-0.09, 0.09), b.y + rand(-0.08, 0.1), b.z + rand(0, 0.12), rand(-0.25, 0.25), rand(0.3, 1.3), rand(-1.2, 0.6), hdr(rand(h[0], h[1]), 1, rand(0.45, 0.6), fire > 1 ? 0.55 : 1.4), rand(0.05, fire > 1 ? 0.19 : 0.06), rand(0.2, 0.55), -1.2, 1.5);
    }
    if (ballLive && !calm && Math.random() < 0.6 && ball.position.z < -0.5) emit(ball.position.x + rand(-0.08, 0.08), 0.05, ball.position.z + 0.12, rand(-0.12, 0.12), rand(0.02, 0.14), rand(-0.6, 0), smoke, rand(0.14, 0.3), rand(0.5, 1), -0.05, 1.2);
    rush += ((ballLive && !calm ? 1 : 0) - rush) * Math.min(1, dt * (ballLive ? 2.2 : 12));
    set.update(time, party); if (!calm && quality) dust.update(dt);
    stepParticles(dt); stepTrail(dt); lightTubes();
    ledClock += dt; if (ledClock > 0.06) { ledClock = 0; drawLed(); }
    for (const r of rings) { r.userData.t += dt; const u = r.userData.t / 0.55; r.visible = u > 0 && u < 1; if (r.visible) { r.scale.setScalar(0.1 + r.userData.size * (1 - (1 - u) ** 3)); r.material.opacity = (1 - u) ** 1.5; } }
    const beam = partyFull > 3 ? Math.min(1, party * 1.5) : 0;                    // lasers from a double upwards
    lasers.forEach((m, i) => { m.visible = beam > 0; if (!beam) return; m.rotation.set(-0.95 + 0.22 * Math.sin(time * 2.1 + i), 0, 0.55 * Math.sin(time * 1.7 + i * 1.3)); m.material.color.copy(hdr((i / 10 + time * 0.25) % 1, 1, 0.55, 1.6)); m.material.opacity = 0.75 * beam; });
    ballLight.position.set(ball.position.x, 0.4, ball.position.z + 0.1);
    ballLight.color.setHSL(FIRE[fire][1], 1, 0.6);
    ballLight.intensity += ((ballLive ? 0.4 + fire * 0.35 : 0) - ballLight.intensity) * Math.min(1, dt * 7);
    ball.material.emissive.setHSL(FIRE[fire][0], 1, 0.5); ball.material.emissiveIntensity = fire > 1 ? 0.8 : fire ? 0.35 : 0.06;
    const swell = party > 0 ? 1.8 : 1; pink.intensity = cyan.intensity = 5 * swell;
    shake *= Math.exp(-dt * 5.5);
    if (drop >= 0) {
      drop += dt; let done = true;
      pins.forEach((p, i) => { const u = (drop - (9 - i) * 0.035) / 0.34; if (u < 1.6) done = false; p.mesh.position.y = u < 1 ? 1.5 * (1 - Math.max(0, u) ** 2) : u < 1.6 ? 0.05 * Math.sin((u - 1) / 0.6 * Math.PI) : 0; });
      if (done) drop = -1;
    }
    if (mirror.visible) reflect();
  }

  /* ---------- Glow, quality ---------- */
  let composer = null, slowFrames = 0, frames = 0, sum = 0, auto = true;
  function buildComposer() {
    const target = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 });
    composer = new THREE.EffectComposer(renderer, target);
    composer.addPass(new THREE.RenderPass(scene, cam));
    composer.addPass(new THREE.UnrealBloomPass(new THREE.Vector2(4, 4), 0.3, 0.45, 1));
    blur = speedBlur(); composer.addPass(blur);
    composer.addPass(new THREE.OutputPass());
  }
  function size(w, h) {
    if (composer) { composer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5)); composer.setSize(w, h); }
    const r = Math.min(window.devicePixelRatio || 1, 1.5) * 0.6; floor.getRenderTarget().setSize(Math.max(64, Math.round(w * r)), Math.max(64, Math.round(h * r)));
    pMat.uniforms.k.value = h * renderer.getPixelRatio() / (2 * Math.tan(cam.fov * Math.PI / 360));
  }
  // A second's worth of slow frames in a row lowers the quality one step
  function govern(raw) {
    if (!auto || !quality || raw > 0.5) return;
    frames++; sum += raw; if (raw > 0.036) slowFrames++;
    if (frames >= 50) { if (slowFrames > 30) setQuality(Math.max(0, quality - (sum / frames > 0.07 ? 2 : 1))); frames = slowFrames = sum = 0; }
  }
  function setQuality(q) { quality = q; floor.visible = dust.mesh.visible = q > 2; set.shafts.forEach((m) => { m.visible = q > 2; }); mirror.visible = q === 1 || q === 2; crowd.visible = q > 0; pink.visible = cyan.visible = q > 0; laneMat.opacity = mirror.visible ? 0.8 : 1; ctx.refit(); }
  // Draws the main view with glow; false when the plain renderer should do it
  function render() {
    if (!on || quality < 2) return false;
    if (!composer) { buildComposer(); ctx.refit(); }
    blur.enabled = quality > 2 && rush > 0.02;
    if (blur.enabled) { eye.copy(ball.position).project(cam); blur.uniforms.eye.value.set(eye.x * 0.5 + 0.5, eye.y * 0.5 + 0.5); blur.uniforms.k.value = 0.085 * rush; }
    composer.render(); return true;
  }
  const eye = new THREE.Vector3();
  const normal = { bg: scene.background.clone(), fog: scene.fog, hemi: [ctx.hemi.color.clone(), ctx.hemi.groundColor.clone(), ctx.hemi.intensity], sun: ctx.sun.intensity };
  const nightFog = new THREE.Fog(0x0a0518, 16, 40);
  function setOn(v, forced) {
    on = v; hall.visible = v; if (forced) auto = false;
    if (v && !env) env = nightEnvironment(renderer);
    scene.environment = v ? env : null; scene.environmentIntensity = 0.45; renderer.toneMappingExposure = v ? 0.95 : 1.15;
    scene.background.set(v ? 0x080414 : normal.bg); scene.fog = v ? nightFog : normal.fog;
    ctx.hemi.color.copy(v ? new THREE.Color(0xa99bff) : normal.hemi[0]); ctx.hemi.groundColor.copy(v ? new THREE.Color(0x2a1450) : normal.hemi[1]); ctx.hemi.intensity = v ? 0.6 : normal.hemi[2];
    ctx.sun.intensity = v ? 1.15 : normal.sun;
    laneMat.transparent = v; laneMat.roughness = v ? 0.2 : 0.32; laneMat.needsUpdate = true;
    if (!v) { ctx.refit(); laneMat.opacity = 1; ball.material.emissiveIntensity = 0; pins.forEach((p) => { p.mesh.position.y = 0; }); drop = -1; }
    else { setQuality(quality); drawLed(); lightTubes(); }
  }

  return { update, render, insets(v) { floor.visible = !v && on && quality > 2; set.back.visible = frame.visible = screen.visible = !v; }, size, setOn, message, impact, celebrate,
    get on() { return on; }, get shake() { return shake; }, get quality() { return quality; }, get maxRatio() { return [1, 1.5, 1.5, 1.5][quality]; },
    roll(level) { fire = calm ? Math.min(level, 1) : level; past = []; ballLive = true; }, rest() { ballLive = false; }, cool() { fire = 0; past = []; fade = 0; },
    dropPins() { if (!calm) drop = 0; }, land() { drop = -1; },
    set onShell(f) { onShell = f; } };
}
