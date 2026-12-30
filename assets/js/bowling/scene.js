/* Bowling scene (three.js): lane, pins, ball, aiming marks, camera. Knows nothing about the game rules. */
import * as THREE from "../../vendor/bowling/three.mjs";
import { FOOT_TO_BALL, FOOT_Z } from "./aim.js";
import { createFx } from "./fx.js";
import { LANE_W, BOARD, HEAD_Z, ARROW_Z, GUTTER_W, GUTTER_D, DECK_END, PIT_Y, PIT_END, BALL_R, PIN_PROFILE, PIN_H, PIN_POS, boardX } from "./sim.js";

const APPROACH = 5.2;
const C = { navy: 0x0b2540, navy2: 0x12355b, teal: 0x0e8a9c, sky: 0x5cc6d6, red: 0xe5432d, dark: 0x4a2f12 };

const mat = (o) => new THREE.MeshStandardMaterial(o);
const flat = (color, opacity = 1) => new THREE.MeshBasicMaterial({ color, transparent: opacity < 1, opacity, side: THREE.DoubleSide, depthWrite: opacity === 1 });

function canvasTexture(w, h, draw) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
// Small repeatable generator, so the wood looks the same on every visit
function rng(seed) { return () => (seed = (seed * 16807) % 2147483647) / 2147483647; }

function boardsTexture(hue, light) {
  const r = rng(77);
  const t = canvasTexture(39 * 26, 1024, (g, w, h) => {
    for (let b = 0; b < 39; b++) {
      const joints = [0, Math.floor(200 + r() * 500), h];
      for (let j = 0; j < 2; j++) {
        g.fillStyle = `hsl(${hue + r() * 5}, ${52 + r() * 8}%, ${light + r() * 9}%)`;
        g.fillRect(b * 26, joints[j], 26, joints[j + 1] - joints[j]);
      }
      g.fillStyle = "rgba(90,50,10,.07)";
      for (let i = 0; i < 5; i++) g.fillRect(b * 26 + r() * 25, 0, 1, h);
      g.fillStyle = "rgba(70,40,10,.38)";
      g.fillRect(b * 26, 0, 1.6, h);
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

// Same boards in grey: dark seams sit lower, and grain makes the varnish uneven
function boardsRelief() {
  const r = rng(77), t = canvasTexture(39 * 26, 1024, (g, w, h) => {
    for (let b = 0; b < 39; b++) {
      const v = 175 + r() * 45; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(b * 26, 0, 26, h);
      for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "90,90,90" : "255,255,255"},${0.05 + r() * 0.12})`; g.fillRect(b * 26 + r() * 25, r() * h, 1 + r(), 60 + r() * 420); }
      g.fillStyle = "#3a3a3a"; g.fillRect(b * 26, 0, 1.6, h);
    }
  });
  t.colorSpace = ""; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

function badge(text, bg, fg = "#fff") {
  const map = canvasTexture(96, 96, (g) => {
    g.beginPath(); g.arc(48, 48, 44, 0, 7); g.fillStyle = bg; g.fill();
    g.lineWidth = 5; g.strokeStyle = "#fff"; g.stroke();
    g.fillStyle = fg; g.font = `800 ${text.length > 1 ? 48 : 56}px Pretendard, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText(text, 48, 52);
  });
  return new THREE.SpriteMaterial({ map, depthTest: false, transparent: true, fog: false });
}

function pinGeometry(rows = 110, around = 44) {
  const pts = [new THREE.Vector2(0, 0)];
  const radius = (h) => {
    let i = 1;
    while (i < PIN_PROFILE.length - 1 && PIN_PROFILE[i][0] < h) i++;
    const [h0, r0] = PIN_PROFILE[i - 1], [h1, r1] = PIN_PROFILE[i], u = (h - h0) / (h1 - h0);
    const m = (a, b) => (b && a ? (b[1] - a[1]) / (b[0] - a[0]) : 0) * (h1 - h0);
    const m0 = m(PIN_PROFILE[i - 2], PIN_PROFILE[i]), m1 = m(PIN_PROFILE[i - 1], PIN_PROFILE[i + 1]);   // smooth (Hermite) between the points
    return r0 * (2 * u ** 3 - 3 * u * u + 1) + m0 * (u ** 3 - 2 * u * u + u) + r1 * (3 * u * u - 2 * u ** 3) + m1 * (u ** 3 - u * u);
  };
  for (let i = 0; i <= rows; i++) { const h = (i / rows) * PIN_H; pts.push(new THREE.Vector2(Math.max(0.001, radius(h)), h)); }
  const geo = new THREE.LatheGeometry(pts, around);
  const y = geo.attributes.position, col = [];
  for (let i = 0; i < y.count; i++) {
    const h = y.getY(i), red = (h > 0.258 && h < 0.272) || (h > 0.284 && h < 0.298);
    col.push(...(red ? [0.72, 0.03, 0.03] : [0.93, 0.92, 0.88]));
  }
  geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  return geo;
}

export function createScene(canvas, calm) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.setScissorTest(true);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(C.navy);
  scene.fog = new THREE.Fog(C.navy, 26, 48);
  const hemi = new THREE.HemisphereLight(0xffffff, 0x54708c, 1.9); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff3dd, 2.4);
  sun.position.set(-1.6, 5, HEAD_Z + 3.4);
  sun.target.position.set(0, 0, HEAD_Z - 0.5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -1.6, right: 1.6, top: 1.9, bottom: -1.9, near: 1, far: 9 });
  sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.004;
  scene.add(sun, sun.target);

  const add = (geo, material, x, y, z, parent = scene) => { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); parent.add(m); return m; };
  const lying = (geo, material, x, y, z, parent) => { const m = add(geo, material, x, y, z, parent); m.rotation.x = -Math.PI / 2; return m; };

  /* Lane, approach, gutters, pit */
  const laneLen = -DECK_END, laneTex = boardsTexture(33, 66);
  laneTex.repeat.set(1, laneLen / 4.5);
  const side = mat({ color: 0x8a5a2a }), top = mat({ map: laneTex, roughness: 0.32 });
  const relief = boardsRelief(); relief.repeat.copy(laneTex.repeat); top.roughnessMap = top.bumpMap = relief; top.bumpScale = 0.6;
  add(new THREE.BoxGeometry(LANE_W, 0.12, laneLen), [side, side, top, side, side, side], 0, -0.06, DECK_END / 2).receiveShadow = true;
  const appTex = boardsTexture(27, 52);
  appTex.repeat.set(3, 1.2);
  add(new THREE.BoxGeometry(LANE_W * 3, 0.12, APPROACH), [side, side, mat({ map: appTex, roughness: 0.5 }), side, side, side], 0, -0.06, APPROACH / 2);
  add(new THREE.BoxGeometry(LANE_W + 2 * GUTTER_W, 0.004, 0.03), flat(0x1b1208), 0, 0.001, 0);
  const dividers = [], gut = mat({ color: 0x33475c, roughness: 0.6 }), wall = mat({ color: C.navy2, roughness: 0.7 });
  for (const s of [-1, 1]) {
    add(new THREE.BoxGeometry(GUTTER_W, 0.04, laneLen), gut, s * (LANE_W + GUTTER_W) / 2, -GUTTER_D - 0.02, DECK_END / 2);
    add(new THREE.BoxGeometry(0.55, 0.14, laneLen), wall, s * (LANE_W / 2 + GUTTER_W + 0.275), -0.02, DECK_END / 2);
    dividers.push(add(new THREE.BoxGeometry(0.08, 0.75, -PIT_END - 17.6), mat({ color: 0x2f6c9c, roughness: 0.8, transparent: true, opacity: 0.4, depthWrite: false }), s * (LANE_W / 2 + GUTTER_W + 0.04), 0.28, (-17.6 + PIT_END) / 2));
  }
  add(new THREE.BoxGeometry(1.7, 0.1, 1.5), mat({ color: 0x0a1826 }), 0, PIT_Y - 0.05, (DECK_END + PIT_END) / 2);
  add(new THREE.BoxGeometry(1.7, 1.6, 0.1), mat({ color: 0x0d2033, roughness: 1 }), 0, 0.2, PIT_END - 0.05);
  // Masking unit above the pins, with the wave of the lab's logo colours
  const sign = add(new THREE.BoxGeometry(5, 0.9, 0.1), mat({ map: canvasTexture(1024, 184, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, "#12355b"); gr.addColorStop(0.5, "#0e8a9c"); gr.addColorStop(1, "#12355b");
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = "#fff"; g.font = "800 84px Pretendard, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("WAVE Lab", w / 2, h / 2 + 4);
  }), roughness: 0.8 }), 0, 1.15, -17.5);

  /* Arrows on boards 5-35, all on one line because the board arithmetic uses one distance; approach dots */
  const arrowGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0.09, 0), new THREE.Vector3(-0.024, -0.07, 0), new THREE.Vector3(0.024, -0.07, 0)]);
  const labels = new THREE.Group(); scene.add(labels);
  for (let b = 5; b <= 35; b += 5) {
    lying(arrowGeo, flat(C.dark), boardX(b), 0.002, ARROW_Z);
    const s = new THREE.Sprite(badge(String(b), "#4a2f12")); s.scale.set(0.1, 0.1, 1); s.position.set(boardX(b), 0.01, ARROW_Z - 0.2); labels.add(s);
  }
  for (const z of [3.66, 4.57]) for (const b of [10, 15, 20, 25, 30]) lying(new THREE.CircleGeometry(b === 20 ? 0.026 : 0.014, 20), flat(0x1b1208), boardX(b), 0.002, z);

  /* Pins */
  const pinGeo = pinGeometry(), pinMat = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.34, clearcoat: 0.8, clearcoatRoughness: 0.12 });
  const red = [], blue = [];
  for (let i = 1; i <= 10; i++) { red.push(badge(String(i), "#d9301f")); blue.push(badge(String(i), "#12355b")); }
  const pins = PIN_POS.map((p, i) => {
    const mesh = add(pinGeo, pinMat, p.x, 0, p.z); mesh.castShadow = true;
    const spot = lying(new THREE.RingGeometry(0.03, 0.042, 28), flat(C.dark, 0.55), p.x, 0.002, p.z);
    const tag = new THREE.Sprite(blue[i]); tag.scale.set(0.13, 0.13, 1); tag.position.set(p.x, 0.48, p.z); labels.add(tag);
    return { mesh, spot, tag, home: p };
  });

  /* Ball */
  const ball = add(new THREE.SphereGeometry(BALL_R, 72, 48), new THREE.MeshPhysicalMaterial({ roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.04, map: canvasTexture(512, 256, (g, w, h) => {
    const r = rng(9); g.fillStyle = "#0c5f78"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 70; i++) {
      g.strokeStyle = ["#1193a8", "#0a3d63", "#5cc6d6"][i % 3]; g.globalAlpha = 0.5; g.lineWidth = 4 + r() * 16;
      const x = r() * w, y = r() * h; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + 60, y - 50, x + 90, y + 50, x + 150 * r(), y + 60 * r()); g.stroke();
    }
    g.globalAlpha = 1; g.fillStyle = "#04121f";
    for (const [x, y, s] of [[236, 104, 7], [260, 104, 7], [248, 138, 9]]) { g.beginPath(); g.arc(x, y, s, 0, 7); g.fill(); }
  }) }), 0, BALL_R, 0);
  ball.castShadow = true;
  // Game ball: grey swirls that take the hall's accent colour
  const marble = canvasTexture(1024, 512, (g, w, h) => {
    const r = rng(23); g.fillStyle = "#fff"; g.fillRect(0, 0, w, h); g.filter = "blur(7px)"; g.lineCap = "round";
    for (let i = 0; i < 46; i++) { const v = i % 3 ? 235 - r() * 60 : 255 - r() * 150; g.strokeStyle = `rgb(${v},${v},${v})`; g.lineWidth = 8 + r() * 34; const x = r() * w, y = r() * h; g.beginPath(); g.moveTo(x - 160, y); g.bezierCurveTo(x, y - 120, x + 60, y + 120, x + 260, y + 30 * r()); g.stroke(); }
    g.filter = "none"; g.fillStyle = "#1a1014"; for (const [x, y, s] of [[476, 208, 13], [522, 208, 13], [499, 276, 17]]) { g.beginPath(); g.arc(x, y, s, 0, 7); g.fill(); }
  });
  const blob = lying(new THREE.CircleGeometry(1, 28), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: canvasTexture(64, 64, (g) => {
    const gr = g.createRadialGradient(32, 32, 4, 32, 32, 32); gr.addColorStop(0, "rgba(20,10,0,.6)"); gr.addColorStop(1, "rgba(20,10,0,0)"); g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  }) }), 0, 0.003, 0);

  /* Left shoe with the centre line that the boards are counted from */
  const shoe = new THREE.Group(); scene.add(shoe);
  const sole = new THREE.Shape();
  sole.moveTo(-0.034, -0.14); sole.bezierCurveTo(-0.036, -0.175, 0.036, -0.175, 0.034, -0.14); sole.bezierCurveTo(0.034, -0.05, 0.052, 0, 0.05, 0.07);
  sole.bezierCurveTo(0.048, 0.17, -0.048, 0.17, -0.05, 0.07); sole.bezierCurveTo(-0.052, 0, -0.034, -0.05, -0.034, -0.14);
  lying(new THREE.ExtrudeGeometry(sole, { depth: 0.045, bevelEnabled: true, bevelSize: 0.006, bevelThickness: 0.008, bevelSegments: 2 }), mat({ color: C.teal, roughness: 0.55 }), 0, 0.01, 0, shoe);
  add(new THREE.BoxGeometry(0.01, 0.004, 0.36), flat(0xffffff), 0, 0.066, -0.02, shoe);
  const outline = lying(new THREE.RingGeometry(0.05, 0.062, 28), flat(0xffffff, 0.85), 0, 0.004, 0.2);

  /* Aiming marks */
  const ribbon = (color, opacity) => { const m = new THREE.Mesh(new THREE.BufferGeometry(), flat(color, opacity)); m.frustumCulled = false; scene.add(m); return m; };
  const path = ribbon(C.sky, 0.95), walk = ribbon(0xffffff, 0.6);
  const setRibbon = (m, x0, z0, x1, z1, w, dash = 0) => {
    const v = [], L = Math.hypot(x1 - x0, z1 - z0), nx = -(z1 - z0) / L * w / 2, nz = (x1 - x0) / L * w / 2;
    const seg = (a, b) => { const p = (u, s) => [x0 + (x1 - x0) * u + s * nx, 0.005, z0 + (z1 - z0) * u + s * nz]; v.push(...p(a, 1), ...p(a, -1), ...p(b, -1), ...p(a, 1), ...p(b, -1), ...p(b, 1)); };
    if (dash) for (let d = 0; d < L; d += dash * 2) seg(d / L, Math.min(1, (d + dash) / L)); else seg(0, 1);
    m.geometry.dispose(); m.geometry = new THREE.BufferGeometry(); m.geometry.setAttribute("position", new THREE.Float32BufferAttribute(v, 3));
  };
  const aimDot = lying(new THREE.CircleGeometry(0.034, 28), flat(C.red), 0, 0.007, ARROW_Z);
  const aimRing = lying(new THREE.RingGeometry(0.034, 0.05, 28), flat(0xffffff), 0, 0.007, ARROW_Z);
  const endRing = lying(new THREE.RingGeometry(0.05, 0.075, 32), flat(C.red), 0, 0.006, HEAD_Z);
  // Game mode: an arrow from the ball to the lane arrows
  const guide = ribbon(C.red, 0.95), guideTip = lying(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0.3, 0), new THREE.Vector3(-0.1, 0, 0), new THREE.Vector3(0.1, 0, 0)]), guide.material, 0, 0.008, 0);
  function setGuide(lay, aim) {
    guide.visible = guideTip.visible = lay !== null;
    if (lay === null) return;
    const x0 = boardX(lay), x1 = boardX(aim), z1 = ARROW_Z + 0.3;
    setRibbon(guide, x0, -0.2, x1, z1, 0.05, 0.13);
    guideTip.position.set(x1, 0.008, z1); guideTip.rotation.z = Math.atan2(x1 - x0, z1) ;
  }
  const marks = [path, walk, outline, aimDot, aimRing, endRing];

  function setAim(foot, aim, endZ) {
    const fx = boardX(foot), x0 = boardX(foot - FOOT_TO_BALL), xa = boardX(aim), at = (z) => x0 + (xa - x0) * z / ARROW_Z;
    let z = endZ, x = at(z), out = Math.abs(x) > LANE_W / 2;
    if (out) { x = Math.sign(x) * LANE_W / 2; z = ARROW_Z * (x - x0) / (xa - x0); }
    setRibbon(path, x0, 0, x, z, 0.042);
    setRibbon(walk, fx, FOOT_Z - 0.25, fx, 0.32, 0.018, 0.12);
    shoe.position.set(fx, 0, FOOT_Z); outline.position.x = fx;
    aimDot.position.x = aimRing.position.x = xa;
    endRing.position.x = x; endRing.position.z = z;
    placeBall(x0, BALL_R, 0);
  }
  function placeBall(x, y, z, q) {
    ball.position.set(x, y, z);
    if (q) ball.quaternion.set(q.x, q.y, q.z, q.w); else ball.quaternion.set(0, 0, 0, 1);
    const h = Math.max(0, y - BALL_R);
    blob.visible = z > DECK_END && y > 0; blob.position.set(x, 0.003, z); blob.scale.setScalar(BALL_R * (1.25 + h));
    blob.material.opacity = Math.max(0.15, 1 - h);
  }
  function rack(standing, hit) {
    pins.forEach((p, i) => {
      const up = standing.includes(i + 1);
      p.mesh.visible = up; p.mesh.position.set(p.home.x, 0, p.home.z); p.mesh.quaternion.set(0, 0, 0, 1);
      p.tag.visible = up; p.tag.material = hit.includes(i + 1) ? red[i] : blue[i];
    });
  }
  function syncPins(bodies) {
    bodies.forEach((b, i) => { if (b) { const p = b.translation(), q = b.rotation(); pins[i].mesh.position.set(p.x, p.y, p.z); pins[i].mesh.quaternion.set(q.x, q.y, q.z, q.w); } });
  }
  const showTags = (on) => { labels.visible = on; };
  const showMarks = (on) => { marks.forEach((m) => { m.visible = on; }); labels.visible = on; };

  /* Cameras: the main one orbits a target; two small ones look at the pins and at the arrows */
  const cam = new THREE.PerspectiveCamera(38, 1, 0.05, 80), pinCam = new THREE.PerspectiveCamera(26, 1.6, 0.1, 60), arrowCam = new THREE.PerspectiveCamera(26, 1.6, 0.1, 60);
  let W = 1, H = 1;
  const wide = (c, aspect, hDeg, vMin) => { c.aspect = aspect; c.fov = Math.max(vMin, 2 * Math.atan(Math.tan(hDeg * Math.PI / 360) / aspect) * 180 / Math.PI); c.updateProjectionMatrix(); };
  function resize(w, h) {
    W = w; H = h;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, fx.on ? fx.maxRatio : 2));
    renderer.setSize(w, h, false);
    wide(cam, w / h, 34, 36);
    fx.size(w, h);
  }
  function view(o, scissor) {
    const [x, y, w, h] = scissor;
    renderer.setViewport(x, y, w, h); renderer.setScissor(x, y, w, h); renderer.render(scene, o);
  }
  function render(o, insets) {
    const cp = Math.cos(o.pitch);
    cam.position.set(o.x + Math.sin(o.yaw) * cp * o.dist, Math.max(0.06, o.y + Math.sin(o.pitch) * o.dist), o.z + Math.cos(o.yaw) * cp * o.dist);
    cam.lookAt(o.x, o.y, o.z);
    if (fx.shake > 0.0005) { const k = fx.shake; cam.position.x += (Math.random() - 0.5) * k; cam.position.y += (Math.random() - 0.5) * k; cam.rotation.z += (Math.random() - 0.5) * k * 0.5; }
    sign.visible = !fx.on && cam.position.z > -8;      // it would hide the pins from close up
    renderer.setViewport(0, 0, W, H); renderer.setScissor(0, 0, W, H);
    if (!fx.render()) view(cam, [0, 0, W, H]);
    sign.visible = false;
    if (!insets) return;
    renderer.shadowMap.autoUpdate = false; 
    for (const { rect, kind } of insets) {
      const c = kind === "pins" ? pinCam : arrowCam, z = kind === "pins" ? HEAD_Z - 0.42 : ARROW_Z - 0.06;
      wide(c, rect[2] / rect[3], 22, 10);
      if (kind === "pins") { c.position.set(0, 2, z + 3.7); c.lookAt(0, 0.27, z); } else { c.position.set(0, 2.3, z + 2.3); c.lookAt(0, 0, z + 0.16); }
      view(c, [rect[0], H - rect[1] - rect[3], rect[2], rect[3]]);
    }
    renderer.shadowMap.autoUpdate = true;
  }

  const fx = createFx({ scene, renderer, cam, pins, ball, pinGeo, pinMat, laneMat: top, guideMat: guide.material, marble, dividers, sideMat: wall, gutMat: gut, hemi, sun, refit: () => W > 1 && resize(W, H) }, calm);
  // Poses for the replay
  const pose = (m) => [m.position.toArray(), m.quaternion.toArray()];
  const snapshot = () => ({ ball: pose(ball), pins: pins.map((p) => (p.mesh.visible ? pose(p.mesh) : null)) });
  function restore(s) {
    const [p, [x, y, z, w]] = s.ball; placeBall(...p, { x, y, z, w });
    s.pins.forEach((q, i) => { if (q) { pins[i].mesh.position.fromArray(q[0]); pins[i].mesh.quaternion.fromArray(q[1]); } });
  }
  setGuide(null);
  return { fx, snapshot, restore, resize, render, setAim, setGuide, showTags, rack, syncPins, placeBall, showMarks, shoe };
}
