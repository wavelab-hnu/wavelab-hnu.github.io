/* Game-mode show on top of scene.js: the lit hall, glow (bloom), lane reflections, wall lettering, sparks, trail and paper confetti.
   Quality: 3 = everything, 2 = no live floor reflection, light shafts or speed blur, 1 = also no glow,
   0 = also no reflections, fewer particles, lower resolution. It steps down by itself on slow devices.
   Colours, hall and materials are in realism.js. */
import * as THREE from "../../vendor/bowling/three.mjs";
import { THEMES, studioEnvironment, createSet, createDust, createFloor, speedBlur } from "./realism.js";
import { LANE_W, HEAD_Z, DECK_END, BALL_R } from "./sim.js";

const MAX = 900, TRAIL = 26, PAPER = 260;
const rand = (a, b) => a + Math.random() * (b - a);

export function createFx(ctx, calm) {
  const { scene, renderer, cam, pins, ball, pinGeo, pinMat, laneMat } = ctx;
  const hall = new THREE.Group(); hall.visible = false; scene.add(hall);
  const add = (geo, material, x, y, z, parent = hall) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); parent.add(m); return m; };
  const glow = (color, opacity = 1) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
  let on = false, quality = 3, time = 0, party = 0, partyFull = 1, heat = 0, shake = 0, ballLive = false, drop = -1, beatOf = null, onTheme = () => {};

  /* ---------- Hall ---------- */
  const ground = new THREE.MeshStandardMaterial({ color: 0x101018, roughness: 0.4 });
  add(new THREE.BoxGeometry(4, 0.1, 28), ground, 0, -0.26, -7);
  const set = createSet(hall), floor = createFloor(hall, []), { col } = set;
  let env = null, rush = 0, blur = null;
  const key = new THREE.PointLight(0xffffff, 6, 8, 1.6), ballLight = new THREE.PointLight(0xffffff, 0, 5, 1.7);
  key.position.set(0, 1.5, HEAD_Z + 1.6); hall.add(key, ballLight);

  /* ---------- Reflections: copies below the lane, seen through a slightly clear surface ---------- */
  const mirror = new THREE.Group(); mirror.scale.y = -1; hall.add(mirror);
  const twins = pins.map(() => { const m = new THREE.Mesh(pinGeo, pinMat); mirror.add(m); return m; });
  const ballTwin = new THREE.Mesh(ball.geometry, ball.material); mirror.add(ballTwin);
  function reflect() {
    const copy = (a, b, r) => { a.visible = b.visible && b.position.y > r - 0.02 && Math.abs(b.position.x) < LANE_W / 2; a.position.copy(b.position); a.quaternion.copy(b.quaternion); };
    pins.forEach((p, i) => copy(twins[i], p.mesh, 0));
    copy(ballTwin, ball, BALL_R);
  }

  /* ---------- Lettering on the end wall ---------- */
  const board = document.createElement("canvas"); board.width = 1024; board.height = 256;
  const g = board.getContext("2d"), boardTex = new THREE.CanvasTexture(board); boardTex.anisotropy = 8;
  const sign = add(new THREE.PlaneGeometry(2.3, 0.575), new THREE.MeshBasicMaterial({ alphaMap: boardTex, color: new THREE.Color(1.1, 1.1, 1.1), transparent: true, depthWrite: false, fog: false }), 0, 1.36, -17.52);
  let msgT = 9, msgBig = 0, words = "";
  function message(text, big = 0) {
    msgT = 0; msgBig = big; words = text;
    g.fillStyle = "#000"; g.fillRect(0, 0, 1024, 256); g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#fff";
    let size = big ? 230 : 150; do { g.font = `900 ${size}px "Pretendard", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif`; size -= 6; } while (g.measureText(text).width > 980);
    g.fillText(text, 512, 136); boardTex.needsUpdate = true;
  }

  /* ---------- Sparks ---------- */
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
  const many = (n) => Math.round(n * (quality ? 1 : 0.35)), tint = new THREE.Color();
  const spark = (k) => tint.copy(Math.random() < 0.5 ? col.acc : col.light).multiplyScalar(k);

  /* ---------- Paper confetti: small two-sided sheets that turn as they fall ---------- */
  const paper = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.036, 0.056), new THREE.MeshStandardMaterial({ roughness: 0.4, side: THREE.DoubleSide }), PAPER), bits = [];
  const pose = new THREE.Object3D();
  for (let i = 0; i < PAPER; i++) { bits.push({ life: 0 }); paper.setColorAt(i, tint.set(0xffffff)); }
  paper.frustumCulled = false; paper.visible = false; hall.add(paper);
  let nextBit = 0;
  function throwPaper(n) {
    for (let i = 0; i < many(n); i++) {
      const k = nextBit, s = i % 2 ? 1 : -1; nextBit = (nextBit + 1) % PAPER;                          // two cannons beside the pins, aimed up and toward the camera
      bits[k] = { life: rand(2.6, 4.4), p: [s * 1.25, 0.15, HEAD_Z + 0.9], v: [-s * rand(0.3, 2.2), rand(2.6, 5), rand(0.4, 3.6)], r: [rand(0, 6), rand(0, 6), rand(0, 6)], w: [rand(-9, 9), rand(-5, 5), rand(-9, 9)], ph: rand(0, 6) };
      paper.setColorAt(k, tint.copy([col.acc, col.light, col.wall][i % 3]));
    }
    paper.instanceColor.needsUpdate = true;
  }
  function stepPaper(dt) {
    let any = false;
    bits.forEach((b, i) => {
      if (b.life > 0) {
        any = true; b.life -= dt;
        const f = Math.exp(-1.5 * dt);
        b.v[0] = b.v[0] * f + Math.sin(time * 3 + b.ph) * 0.9 * dt; b.v[1] = Math.max(-0.75, b.v[1] * f - 3.2 * dt); b.v[2] *= f;
        for (let a = 0; a < 3; a++) { b.p[a] += b.v[a] * dt; b.r[a] += b.w[a] * dt; }
        if (b.p[1] < 0.012 && b.v[1] < 0) { b.p[1] = 0.012; b.v = [0, 0, 0]; b.w = [0, 0, 0]; b.r = [Math.PI / 2, 0, b.r[2]]; }
        pose.position.fromArray(b.p); pose.rotation.set(...b.r); pose.scale.setScalar(Math.min(1, b.life * 3));
      } else pose.scale.setScalar(0);
      pose.updateMatrix(); paper.setMatrixAt(i, pose.matrix);
    });
    paper.visible = any; if (any) paper.instanceMatrix.needsUpdate = true;
  }

  /* ---------- Trail and shock rings ---------- */
  const tPos = new Float32Array(TRAIL * 6), tCol = new Float32Array(TRAIL * 6), idx = [];
  for (let i = 0; i < TRAIL - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  const tGeo = new THREE.BufferGeometry(); tGeo.setIndex(idx);
  tGeo.setAttribute("position", new THREE.BufferAttribute(tPos, 3)); tGeo.setAttribute("color", new THREE.BufferAttribute(tCol, 3));
  const trail = new THREE.Mesh(tGeo, glow(0xffffff)); trail.material.vertexColors = true; trail.frustumCulled = false; hall.add(trail);
  let past = [], fade = 0;
  function stepTrail(dt) {
    if (ballLive) { past.unshift([ball.position.x, ball.position.z]); if (past.length > TRAIL) past.pop(); fade = 1; } else fade = Math.max(0, fade - dt * 2);
    trail.visible = fade > 0 && past.length > 1;
    if (!trail.visible) return;
    for (let i = 0; i < TRAIL; i++) {
      const p = past[Math.min(i, past.length - 1)], u = 1 - i / (TRAIL - 1), w = BALL_R * (0.25 + 0.7 * u);
      tPos.set([p[0] - w, 0.012, p[1], p[0] + w, 0.012, p[1]], i * 6);
      tint.copy(col.acc).multiplyScalar(u * u * fade * (0.16 + heat * 0.16));
      tCol.set([tint.r, tint.g, tint.b, tint.r, tint.g, tint.b], i * 6);
    }
    tGeo.attributes.position.needsUpdate = tGeo.attributes.color.needsUpdate = true;
  }
  const rings = [0, 1].map(() => { const m = add(new THREE.RingGeometry(0.93, 1, 72), glow(0xffffff), 0, 0.02, HEAD_Z); m.rotation.x = -Math.PI / 2; m.visible = false; m.userData.t = 9; return m; });
  function ring(i, x, z, color, size, delay) { const r = rings[i]; r.position.set(x, 0.02 + i * 0.01, z); r.material.color.copy(color).multiplyScalar(1.2); r.userData.t = -delay; r.userData.size = size; }

  /* ---------- Events ---------- */
  function impact(strength) {
    if (calm) return;
    const b = ball.position, z = b.z - BALL_R;
    shake = 0.015 + 0.04 * strength; ballLight.intensity = 0.8 + strength;
    ring(0, b.x, z, col.light, 0.9 + strength, 0); ring(1, b.x, z, col.acc, 0.6 + strength * 0.7, 0.08);
    for (let i = 0; i < many(40 + 110 * strength); i++) {
      const a = rand(-1.3, 1.3), v = rand(1, 4.8);
      emit(b.x + rand(-0.05, 0.05), rand(0.05, 0.3), z, Math.sin(a) * v, rand(0.4, 3.2), -Math.cos(a) * v * rand(-0.35, 0.8), spark(1.6), rand(0.012, 0.034), rand(0.3, 0.9), 6, 1.4);
    }
  }
  // level: 1 spare, 2 strike, 3 double, 4 turkey and more
  function celebrate(level) {
    party = partyFull = calm ? 0 : 1.4 + level * 0.9;
    if (!calm) throwPaper([0, 50, 110, 170, 250][level]);
  }

  function update(dt, raw) {
    if (!on) return;
    govern(raw);
    if (!calm) time += dt;
    party = Math.max(0, party - dt); msgT += dt;
    if (ballLive && heat && !calm) for (let i = 0; i < many(heat * 2); i++) emit(ball.position.x + rand(-0.09, 0.09), ball.position.y + rand(-0.08, 0.1), ball.position.z + rand(0, 0.12), rand(-0.3, 0.3), rand(0.2, 1), rand(-1.2, 0.6), spark(1.5), rand(0.015, 0.04), rand(0.25, 0.6), 1.5, 1.5);
    rush += ((ballLive && !calm ? 1 : 0) - rush) * Math.min(1, dt * (ballLive ? 2.2 : 12));
    const beat = beatOf?.() ?? time * 2.07;                                          // no music: the same tempo, silently
    set.update(dt, beat, party ? Math.min(1, party / partyFull * 1.6) : 0, ballLive ? ball.position.z : null, calm);
    if (!calm && quality) dust.update(dt);
    stepParticles(dt); stepPaper(dt); stepTrail(dt);
    const u = Math.min(1, msgT / 0.45), e = 1 - (1 - u) ** 4; sign.material.opacity = e; sign.scale.setScalar(calm || !msgBig ? 1 : 1.35 - 0.35 * e + (party ? 0.03 * Math.exp(-(beat % 1) * 5) : 0));
    for (const r of rings) { r.userData.t += dt; const u = r.userData.t / 0.6; r.visible = u > 0 && u < 1; if (r.visible) { r.scale.setScalar(0.1 + r.userData.size * (1 - (1 - u) ** 3)); r.material.opacity = (1 - u) ** 1.5; } }
    ctx.hemi.color.copy(col.light); ctx.hemi.groundColor.copy(col.wall); ground.color.copy(col.deep); ctx.sideMat.color.copy(col.deep).lerp(col.wall, 0.22); ctx.gutMat.color.copy(col.deep).lerp(col.wall, 0.1); scene.background.copy(col.deep); fog.color.copy(col.deep); key.color.copy(col.light);
    ballLight.position.set(ball.position.x, 0.4, ball.position.z + 0.1); ballLight.color.copy(col.acc);
    ballLight.intensity += ((ballLive ? 0.4 + heat * 0.3 : 0) - ballLight.intensity) * Math.min(1, dt * 7);
    ball.material.color.copy(col.acc); ball.material.emissive.copy(col.acc); ball.material.emissiveIntensity = heat * 0.16; ctx.guideMat.color.copy(col.aim); sign.material.color.copy(col.word).multiplyScalar(1.1);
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
    composer.addPass(new THREE.UnrealBloomPass(new THREE.Vector2(4, 4), 0.28, 0.5, 1));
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
  function setQuality(q) { quality = q; floor.visible = dust.mesh.visible = q > 2; set.shafts.forEach((m) => { m.visible = q > 2; }); mirror.visible = q === 1 || q === 2; key.visible = q > 0; laneMat.opacity = mirror.visible ? 0.8 : 1; ctx.refit(); }
  // Draws the main view with glow; false when the plain renderer should do it
  function render() {
    if (!on || quality < 2) return false;
    if (!composer) { buildComposer(); ctx.refit(); }
    blur.enabled = quality > 2 && rush > 0.02;
    if (blur.enabled) { eye.copy(ball.position).project(cam); blur.uniforms.eye.value.set(eye.x * 0.5 + 0.5, eye.y * 0.5 + 0.5); blur.uniforms.k.value = 0.085 * rush; }
    composer.render(); return true;
  }
  const eye = new THREE.Vector3();
  const normal = { bg: scene.background.clone(), fog: scene.fog, hemi: [ctx.hemi.color.clone(), ctx.hemi.groundColor.clone(), ctx.hemi.intensity], sun: ctx.sun.intensity, map: ball.material.map, guide: ctx.guideMat.color.clone(), side: ctx.sideMat.color.clone(), gut: ctx.gutMat.color.clone() };
  const fog = new THREE.Fog(0x000000, 18, 60);
  function setOn(v, forced) {
    on = v; hall.visible = v; if (forced) auto = false;
    if (v && !env) { env = studioEnvironment(renderer); document.fonts?.load("900 40px Pretendard", "스").then(() => message(words, msgBig), () => {}); }
    scene.environment = v ? env : null; scene.environmentIntensity = 0.6; renderer.toneMappingExposure = v ? 1 : 1.15;
    scene.fog = v ? fog : normal.fog; ctx.hemi.intensity = v ? 0.9 : normal.hemi[2]; ctx.sun.intensity = v ? 1.5 : normal.sun;
    laneMat.transparent = v; laneMat.roughness = v ? 0.2 : 0.32; laneMat.needsUpdate = true;
    ball.material.map = v ? ctx.marble : normal.map; ctx.dividers.forEach((m) => { m.visible = !v; });
    if (!v) {
      scene.background.copy(normal.bg); ctx.hemi.color.copy(normal.hemi[0]); ctx.hemi.groundColor.copy(normal.hemi[1]); ctx.guideMat.color.copy(normal.guide); ctx.sideMat.color.copy(normal.side); ctx.gutMat.color.copy(normal.gut);
      ctx.refit(); laneMat.opacity = 1; ball.material.color.set(0xffffff); ball.material.emissiveIntensity = 0; pins.forEach((p) => { p.mesh.position.y = 0; }); drop = -1;
    } else setQuality(quality);
  }
  function theme(i, jump) { set.setTheme(i, jump || calm); onTheme(THEMES[i]); }

  return { update, render, size, setOn, message, impact, celebrate, theme,
    get on() { return on; }, get shake() { return shake; }, get quality() { return quality; }, get maxRatio() { return [1, 1.5, 1.5, 1.5][quality]; },
    roll(level) { heat = calm ? Math.min(level, 1) : level; past = []; ballLive = true; }, rest() { ballLive = false; }, cool() { heat = 0; past = []; fade = 0; },
    dropPins() { if (!calm) drop = 0; }, land() { drop = -1; },
    set beatOf(f) { beatOf = f; }, set onTheme(f) { onTheme = f; } };
}
