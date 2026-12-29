/* Realistic look for the bowling game (used by fx.js): night environment light, skyline mural and festoon lights,
   light shafts, dust, a live floor reflection and a speed blur pass. */
import * as THREE from "../../vendor/bowling/three.mjs";
import { LANE_W, BOARD, HEAD_Z, DECK_END } from "./sim.js";

const rand = (a, b) => a + Math.random() * (b - a);

/* Light that glossy surfaces pick up: a small night scene of soft coloured panels, turned into an environment map */
export function nightEnvironment(renderer) {
  const s = new THREE.Scene(); s.background = new THREE.Color(0x05030f);
  const panel = (color, k, w, h, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  panel(0xff3da8, 5, 1.2, 7, -7, 2.5, -3); panel(0x2fd8ff, 5, 1.2, 7, 7, 2.5, -3);
  panel(0xffe2b0, 9, 5, 0.7, 0, 6, -2); panel(0xffe2b0, 6, 5, 0.5, 0, 6, 3); panel(0x7a4dff, 3, 9, 1.4, 0, 2, -9); panel(0x3b2a66, 1.2, 14, 14, 0, -6, 0);
  const pm = new THREE.PMREMGenerator(renderer), t = pm.fromScene(s, 0.03).texture;
  pm.dispose();
  return t;
}

/* Riverside skyline at night: dark blocks whose windows, bridge and neon give off light */
function skyline() {
  const c = document.createElement("canvas"); c.width = 2048; c.height = 384;
  const g = c.getContext("2d"), W = c.width, base = 270;
  let seed = 41; const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const sky = g.createLinearGradient(0, 0, 0, base); sky.addColorStop(0, "#070418"); sky.addColorStop(1, "#3a1a5e"); g.fillStyle = sky; g.fillRect(0, 0, W, base);
  for (let layer = 0; layer < 2; layer++) for (let x = -20; x < W;) {
    const w = 40 + r() * 80, h = (layer ? 50 : 100) + r() * (layer ? 110 : 140);
    g.fillStyle = layer ? "#0c0820" : "#1a1036"; g.fillRect(x, base - h, w, h);
    const hue = r();
    for (let yy = base - h + 10; yy < base - 8; yy += 13) for (let xx = x + 7; xx < x + w - 9; xx += 12) if (r() < (layer ? 0.5 : 0.28)) {
      g.fillStyle = hue < 0.6 ? `rgba(255,${190 + r() * 50},${110 + r() * 60},${0.5 + r() * 0.5})` : `rgba(120,${190 + r() * 60},255,${0.4 + r() * 0.5})`; g.fillRect(xx, yy, 6, 7);
    }
    if (layer && r() < 0.35) { g.strokeStyle = ["#ff3da8", "#2fd8ff", "#ffd36b"][Math.floor(r() * 3)]; g.lineWidth = 4; g.strokeRect(x + 3, base - h + 3, w - 6, h * 0.5); }
    x += w + r() * 14;
  }
  const water = g.createLinearGradient(0, base, 0, 384); water.addColorStop(0, "#1a1040"); water.addColorStop(1, "#060312"); g.fillStyle = water; g.fillRect(0, base, W, 114);
  for (let i = 0; i < 420; i++) { g.fillStyle = ["rgba(255,200,120,", "rgba(255,61,168,", "rgba(47,216,255,"][i % 3] + (0.12 + r() * 0.3) + ")"; const y = base + r() * 110; g.fillRect(r() * W, y, 10 + r() * 50, 1.5 + (y - base) / 45); }
  g.strokeStyle = "#ffd9a0"; g.lineWidth = 3; g.beginPath(); g.moveTo(0, base - 4); g.lineTo(W, base - 4); g.stroke();
  for (let x = 0; x < W; x += 256) { g.beginPath(); g.moveTo(x, base - 4); g.quadraticCurveTo(x + 128, base - 92, x + 256, base - 4); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

export function createSet(hall) {
  const mural = new THREE.MeshStandardMaterial({ color: 0x222222, emissive: 0xffffff, emissiveMap: skyline(), emissiveIntensity: 0.8, roughness: 0.7, envMapIntensity: 0.2, fog: false });
  const back = new THREE.Mesh(new THREE.PlaneGeometry(14, 2.62), mural); back.position.set(0, 2.42, -17.7); hall.add(back);
  for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(20, 3.75), mural); m.position.set(s * 7, 1.6, -7.6); m.rotation.y = -s * Math.PI / 2; hall.add(m); }

  // Festoon lights: strings of bulbs across the hall (one instanced mesh)
  const strings = 9, per = 23, bulbs = new THREE.InstancedMesh(new THREE.SphereGeometry(0.035, 8, 6), new THREE.MeshBasicMaterial({ fog: false }), strings * per), m4 = new THREE.Matrix4();
  const wire = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.006, 0.006), new THREE.MeshBasicMaterial({ color: 0x1a1230 }), strings * (per - 1));
  const at = (k, i) => { const u = i / (per - 1); return new THREE.Vector3(-5.6 + 11.2 * u, 3.15 - 0.62 * (1 - (((u * 2) % 1) * 2 - 1) ** 2) + (k % 2) * 0.12, -0.6 - k * 1.95 + (u - 0.5) * (k % 2 ? 1.5 : -1.5)); };
  const tone = [], ex = new THREE.Vector3(), ey = new THREE.Vector3(0, 1, 0), ez = new THREE.Vector3();
  for (let k = 0; k < strings; k++) for (let i = 0; i < per; i++) {
    const p = at(k, i), n = k * per + i;
    bulbs.setMatrixAt(n, m4.makeTranslation(p.x, p.y, p.z)); tone.push([[0.1, 0.1, 0.09, 0.92, 0.5][(i + k) % 5], rand(0, 6.28)]); bulbs.setColorAt(n, new THREE.Color(1, 1, 1));
    if (i < per - 1) { const q = at(k, i + 1), mid = p.clone().add(q).multiplyScalar(0.5); ex.copy(q).sub(p); ez.crossVectors(ex, ey).normalize(); m4.makeBasis(ex, ey, ez).setPosition(mid.x, mid.y + 0.035, mid.z); wire.setMatrixAt(k * (per - 1) + i, m4); }
  }
  bulbs.frustumCulled = wire.frustumCulled = false; hall.add(bulbs, wire);
  const c = new THREE.Color();

  // Ball returns beside the approach, with polished balls
  const metal = new THREE.MeshStandardMaterial({ color: 0x9aa4b5, metalness: 0.95, roughness: 0.28 }), shell = new THREE.MeshStandardMaterial({ color: 0x1b1436, metalness: 0.3, roughness: 0.35 });
  const box = (w, h, d, mat, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); hall.add(m); };
  const sphere = new THREE.SphereGeometry(0.108, 32, 24), polish = ["#d61f69", "#ff8a1f", "#5b2bd6", "#14a37f", "#1f6fe0"].map((color) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.05 }));
  for (const s of [-1, 1]) {
    box(0.34, 0.42, 1.5, shell, s * 1.42, 0.18, 0.95);
    for (const e of [-0.14, 0.14]) box(0.025, 0.03, 1.5, metal, s * 1.42 + e, 0.42, 0.95);
    for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(sphere, polish[(i + (s > 0 ? 2 : 0)) % 5]); m.position.set(s * 1.42, 0.49, 0.4 + i * 0.26); hall.add(m); }
  }

  /* Light shafts: cones that glow most where you look through the middle of them */
  const shaftMat = (color, k) => new THREE.ShaderMaterial({
    uniforms: { color: { value: new THREE.Color(color) }, k: { value: k }, time: { value: 0 } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    vertexShader: "varying vec3 n, v, w; varying float h; void main(){ vec4 p = modelViewMatrix * vec4(position, 1.); n = normalize(normalMatrix * normal); v = normalize(-p.xyz); w = (modelMatrix * vec4(position, 1.)).xyz; h = uv.y; gl_Position = projectionMatrix * p; }",
    fragmentShader: "uniform vec3 color; uniform float k, time; varying vec3 n, v, w; varying float h; void main(){ float e = pow(abs(dot(normalize(n), normalize(v))), 2.6); float haze = .72 + .28 * sin(w.x * 3.1 + time * .5) * sin(w.y * 4.3 - time * .7 + w.z * 1.7); gl_FragColor = vec4(color * k * e * h * h * smoothstep(0., .12, h) * haze, 1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}"
  });
  const shafts = [[0xffe6bf, 0.16, -0.55, HEAD_Z + 0.9, 0.62], [0xffe6bf, 0.16, 0.55, HEAD_Z + 0.9, 0.62], [0xff4fb4, 0.2, -1.25, -4.5, 0.55], [0x45d9ff, 0.2, 1.25, -7.5, 0.55], [0x8d5bff, 0.22, -1.25, -10.5, 0.55], [0xff4fb4, 0.2, 1.25, -13.5, 0.55]].map(([color, k, x, z, rad]) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.05, rad, 3, 40, 1, true).translate(0, -1.5, 0), shaftMat(color, k)); m.position.set(x * 1.3, 3, z); m.rotation.z = -x * 0.22; m.userData = { k, tilt: m.rotation.z }; hall.add(m); return m;
  });

  return {
    back, shafts,
    update(time, party) {
      for (let i = 0; i < tone.length; i++) { const [h, ph] = tone[i]; c.setHSL(party > 0 ? (h + time * 0.6 + i * 0.03) % 1 : h, party > 0 ? 1 : 0.85, 0.62).multiplyScalar(1.15 + 0.35 * Math.sin(time * (party > 0 ? 6 : 1.3) + ph)); bulbs.setColorAt(i, c); }
      bulbs.instanceColor.needsUpdate = true;
      shafts.forEach((m, i) => { m.material.uniforms.time.value = time; m.material.uniforms.k.value = m.userData.k * (party > 0 ? 1.7 : 1); m.rotation.z = m.userData.tilt + (i > 1 ? 0.13 * Math.sin(time * (party > 0 ? 1.6 : 0.35) + i) : 0); });
    }
  };
}

/* Dust that hangs in the light */
export function createDust(hall, material) {
  const n = 170, pos = new Float32Array(n * 3), col = new Float32Array(n * 3), size = new Float32Array(n), way = [];
  for (let i = 0; i < n; i++) { pos.set([rand(-1.9, 1.9), rand(0.1, 2.4), rand(-18.5, 3)], i * 3); const k = rand(0.12, 0.5); col.set([k, k * 0.85, k * 0.7], i * 3); size[i] = rand(0.008, 0.02); way.push([rand(-0.04, 0.04), rand(-0.02, 0.03), rand(-0.05, 0.05)]); }
  const geo = new THREE.BufferGeometry();
  for (const [name, a, k] of [["position", pos, 3], ["color", col, 3], ["size", size, 1]]) geo.setAttribute(name, new THREE.BufferAttribute(a, k));
  const dust = new THREE.Points(geo, material); dust.frustumCulled = false; hall.add(dust);
  return { mesh: dust, update(dt) { for (let i = 0; i < n; i++) for (let a = 0; a < 3; a++) { const j = i * 3 + a; pos[j] += way[i][a] * dt; if (a === 1 && (pos[j] < 0.05 || pos[j] > 2.5)) way[i][1] *= -1; if (a === 0 && Math.abs(pos[j]) > 2) way[i][0] *= -1; } geo.attributes.position.needsUpdate = true; } };
}

/* Live reflection of the whole hall in the lanes and the approach. Each board mirrors at a slightly different angle, as real lanes do. */
export function createFloor(hall, sideLanes) {
  const v = [], quad = (x0, x1, y0, y1) => v.push(x0, y0, 0, x1, y0, 0, x1, y1, 0, x0, y0, 0, x1, y1, 0, x0, y1, 0), w = LANE_W / 2;
  quad(-w, w, 0, -DECK_END); quad(-w * 3, w * 3, -5.2, 0);
  for (const x of sideLanes) quad(x - w, x + w, 0, -DECK_END);
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(v, 3));
  const floor = new THREE.Reflector(geo, { multisample: 0, clipBias: 0.001, color: 0xffffff, shader: {
    name: "LaneReflection", uniforms: { color: { value: null }, tDiffuse: { value: null }, textureMatrix: { value: null } },
    vertexShader: "uniform mat4 textureMatrix; varying vec4 t; varying vec3 w; void main(){ t = textureMatrix * vec4(position, 1.); w = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
    fragmentShader: `uniform vec3 color; uniform sampler2D tDiffuse; varying vec4 t; varying vec3 w;
      float hash(float n){ return fract(sin(n * 91.7) * 4371.3); }
      void main(){
        float b = w.x / ${BOARD.toFixed(5)}, id = floor(b), seam = smoothstep(.0, .07, fract(b)) * smoothstep(1., .93, fract(b));
        vec3 toEye = normalize(cameraPosition - w);
        float fres = .09 + .5 * pow(1. - max(toEye.y, 0.), 4.);
        vec2 uv = t.xy / t.w + vec2((hash(id) - .5) * .006, (hash(id + 7.) - .5) * .012);
        vec3 c = vec3(0.); float sum = 0.;
        for (int i = -4; i <= 4; i++) { float f = float(i), k = exp(-f * f * .12); c += min(texture2D(tDiffuse, uv + vec2(f * .0009, f * .0052)).rgb, vec3(1.4)) * k; sum += k; }
        gl_FragColor = vec4(c / sum * fres * mix(.45, 1., seam), 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` } });
  Object.assign(floor.material, { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  floor.rotation.x = -Math.PI / 2; floor.position.y = 0.0014; hall.add(floor);
  return floor;
}

/* Speed blur: streaks away from a point, none at the point itself */
export const speedBlur = () => new THREE.ShaderPass({
  uniforms: { tDiffuse: { value: null }, eye: { value: new THREE.Vector2(0.5, 0.6) }, k: { value: 0 } },
  vertexShader: "varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",
  fragmentShader: "uniform sampler2D tDiffuse; uniform vec2 eye; uniform float k; varying vec2 u; void main(){ vec2 d = u - eye; float far = smoothstep(.1, .6, length(d)); vec3 c = vec3(0.); float j = fract(sin(dot(gl_FragCoord.xy, vec2(12.9, 78.2))) * 43758.5); for (int i = 0; i < 10; i++) c += texture2D(tDiffuse, u - d * k * far * (float(i) + j) / 10.).rgb; gl_FragColor = vec4(c / 10., 1.); }"
});
