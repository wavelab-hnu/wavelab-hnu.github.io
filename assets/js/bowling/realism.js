/* The hall of the bowling game (used by fx.js): colour themes, light arches that follow the music, environment light,
   light shafts, dust, a live floor reflection and a speed blur pass. */
import * as THREE from "../../vendor/bowling/three.mjs";
import { LANE_W, BOARD, HEAD_Z, DECK_END } from "./sim.js";

const rand = (a, b) => a + Math.random() * (b - a);

/* Colours of the hall: deep = shadow, wall = lit wall, light = light arches, acc = accent (ball, wall disc, buttons), ink = text on the accent, aim = aiming arrow, word = lettering on the disc */
export const THEMES = [
  { deep: "#070d3a", wall: "#2340e0", light: "#c3d0ff", acc: "#ff6b3d", ink: "#1a0a05", aim: "#ff5a2a", word: "#ffffff" },
  { deep: "#02231f", wall: "#0a8a72", light: "#bff5e2", acc: "#ff8c6b", ink: "#1f0d08", aim: "#e2452a", word: "#ffffff" },
  { deep: "#360a18", wall: "#d8403a", light: "#ffd9c7", acc: "#ffd9a0", ink: "#2a1005", aim: "#c4221c", word: "#8a1220" },
  { deep: "#0b0b0f", wall: "#4a4a58", light: "#ffffff", acc: "#ff4f2e", ink: "#1a0502", aim: "#ff4f2e", word: "#ffffff" }
];
const ARCHES = 14, archZ = (i) => 1.6 - i * 1.45, R = 1.9, SPRING = 0.75;     // tunnel: half width and where the curve starts (m)

/* Light that glossy surfaces pick up: white softboxes in a dim room, turned into an environment map */
export function studioEnvironment(renderer) {
  const s = new THREE.Scene(); s.background = new THREE.Color(0x0a0a10);
  const panel = (k, w, h, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(k, k, k), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  for (const z of [-6, -2, 2, 6]) panel(7, 5, 0.45, 0, 6, z);
  panel(2.2, 0.5, 7, -7, 2.5, -2); panel(2.2, 0.5, 7, 7, 2.5, -2); panel(1.4, 8, 2, 0, 2, -9); panel(0.12, 14, 14, 0, -6, 0);
  const pm = new THREE.PMREMGenerator(renderer), t = pm.fromScene(s, 0.02).texture;
  pm.dispose();
  return t;
}

/* The hall: a vaulted tunnel around one lane, lit by slim arches, with a glowing disc rising behind the pins */
export function createSet(hall) {
  const col = Object.fromEntries(["deep", "wall", "light", "acc", "aim", "word"].map((k) => [k, new THREE.Color(THEMES[0][k])])), goal = Object.fromEntries(Object.keys(col).map((k) => [k, col[k].clone()]));
  const level = new Array(ARCHES).fill(0.3), zs = level.map((_, i) => archZ(i));

  // Wall: the arch outline swept along the lane; the shader adds the light each arch throws on it
  const line = [[-R, -0.35], [-R, SPRING * 0.5]];
  for (let i = 0; i <= 40; i++) { const a = Math.PI * (1 - i / 40); line.push([R * Math.cos(a), SPRING + R * Math.sin(a)]); }
  line.push([R, SPRING * 0.5], [R, -0.35]);
  const v = [], z0 = 7, z1 = -21;
  for (let i = 0; i < line.length - 1; i++) { const [a, b] = line[i], [c, d] = line[i + 1]; v.push(a, b, z0, a, b, z1, c, d, z0, c, d, z0, a, b, z1, c, d, z1); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(v, 3));
  const uniforms = { deep: { value: col.deep }, wall: { value: col.wall }, light: { value: col.light }, acc: { value: col.acc }, level: { value: level }, zs: { value: zs }, party: { value: 0 }, beat: { value: 0 } };
  const vert = "varying vec3 w; void main(){ w = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }";
  const end = "\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}";
  const shell = new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms, vertexShader: vert, side: THREE.FrontSide, fragmentShader: `uniform vec3 deep, wall, light, acc; uniform float level[${ARCHES}], zs[${ARCHES}], party; varying vec3 w;
    void main(){
      float near = 0., wide = 0.;
      for (int i = 0; i < ${ARCHES}; i++) { float d = abs(w.z - zs[i]); near += level[i] * exp(-d * 9.); wide += level[i] * exp(-d * 1.7); }
      float up = smoothstep(-.3, 2.4, w.y), seam = smoothstep(.0, .02, abs(fract((w.z - 1.6) / 1.45 + .5) - .5) - .47);
      vec3 c = mix(deep * .55, wall, clamp(wide * (.35 + .4 * up), 0., 1.)) + mix(light, acc, party * .5) * near * .22;
      gl_FragColor = vec4(c, 1.);` + end })); shell.frustumCulled = false; hall.add(shell);

  // Arches: one shape, drawn once for each position
  const s = new THREE.Shape(), r = R - 0.02, q = r - 0.045;
  s.moveTo(r, -0.1); s.lineTo(r, SPRING); s.absarc(0, SPRING, r, 0, Math.PI, false); s.lineTo(-r, -0.1); s.lineTo(-q, -0.1); s.lineTo(-q, SPRING); s.absarc(0, SPRING, q, Math.PI, 0, true); s.lineTo(q, -0.1);
  const arches = new THREE.InstancedMesh(new THREE.ExtrudeGeometry(s, { depth: 0.035, bevelEnabled: false, curveSegments: 40 }), new THREE.MeshBasicMaterial({ fog: false }), ARCHES), m4 = new THREE.Matrix4(), c = new THREE.Color();
  zs.forEach((z, i) => { arches.setMatrixAt(i, m4.makeTranslation(0, 0, z)); arches.setColorAt(i, c); }); arches.frustumCulled = false; hall.add(arches);

  // End wall with the disc
  const back = new THREE.Mesh(new THREE.PlaneGeometry(2 * R, 1.9), new THREE.ShaderMaterial({ uniforms, vertexShader: vert, fragmentShader: `uniform vec3 deep, wall, light, acc; uniform float party, beat; varying vec3 w;
    void main(){
      float d = length(w.xy - vec2(0., .8)), rad = 1.12 + .03 * beat, disc = smoothstep(rad + .006, rad - .006, d);
      vec3 ground = mix(mix(deep, wall, .35), deep, smoothstep(1., 2., d)); ground = mix(ground, acc * .5, exp(-max(d - rad, 0.) * 9.) * (.35 + .25 * party));
      vec3 sun = acc * (.8 + .22 * smoothstep(.9, 1.95, w.y) + .1 * beat + .08 * party);
      gl_FragColor = vec4(mix(ground, sun, disc), 1.);` + end })); back.position.set(0, 1.8, -17.6); hall.add(back);

  // Ball return beside the approach
  const metal = new THREE.MeshStandardMaterial({ color: 0xd5d8e0, metalness: 0.95, roughness: 0.25 }), body = new THREE.MeshStandardMaterial({ color: 0xf2f0ec, roughness: 0.35 });
  const box = (w, h, d, mat, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); hall.add(m); };
  const sphere = new THREE.SphereGeometry(0.108, 32, 24), polish = ["#f4f1ea", "#ff6b3d", "#17171d", "#2340e0"].map((color) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.04 }));
  box(0.32, 0.4, 1.3, body, 1.4, 0.2, 1);
  for (const e of [-0.12, 0.12]) box(0.02, 0.03, 1.3, metal, 1.4 + e, 0.42, 1);
  polish.forEach((mat, i) => { const m = new THREE.Mesh(sphere, mat); m.position.set(1.4, 0.49, 0.55 + i * 0.27); hall.add(m); });

  /* Two soft light shafts over the pins: they glow most where you look through the middle of them */
  const shafts = [-0.62, 0.62].map((x) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.62, 2.6, 40, 1, true).translate(0, -1.3, 0), new THREE.ShaderMaterial({
      uniforms: { k: { value: 0.13 } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
      vertexShader: "varying vec3 n, v; varying float h; void main(){ vec4 p = modelViewMatrix * vec4(position, 1.); n = normalize(normalMatrix * normal); v = normalize(-p.xyz); h = uv.y; gl_Position = projectionMatrix * p; }",
      fragmentShader: "uniform float k; varying vec3 n, v; varying float h; void main(){ float e = pow(abs(dot(normalize(n), normalize(v))), 2.6); gl_FragColor = vec4(vec3(1., .95, .88) * k * e * h * h * smoothstep(0., .12, h), 1.);" + end }));
    m.position.set(x, 2.55, HEAD_Z + 1.1); m.rotation.z = -x * 0.3; hall.add(m); return m;
  });

  let theme = 0;
  return {
    shafts, col,
    get theme() { return theme; },
    setTheme(i, jump) { theme = i; for (const k in goal) { goal[k].set(THEMES[i][k]); if (jump) col[k].copy(goal[k]); } },
    // beat: position in the music, in beats; party 0 to 1; ballZ: null when no ball is rolling
    update(dt, beat, party, ballZ, calm) {
      for (const k in goal) col[k].lerp(goal[k], 1 - Math.exp(-dt * 2.5));
      const f = beat % 1, pulse = calm ? 0 : Math.exp(-f * 5);
      uniforms.party.value = party; uniforms.beat.value = pulse;
      for (let i = 0; i < ARCHES; i++) {
        const run = calm ? 0 : Math.exp(-(((i / ARCHES - (beat / 2) % 1) * 5) ** 2));                 // one wave down the lane every two beats
        const odd = calm ? 0 : (Math.floor(beat * 2) + i) % 2 ? 1 : 0.15;
        const near = ballZ === null ? 0 : Math.exp(-((zs[i] - ballZ) ** 2) / 1.3);
        level[i] = (0.34 + 0.42 * run + 0.1 * pulse) * (1 - party) + (0.35 + 0.75 * odd) * party + near * 0.7;
        c.copy(col.light); if (party && odd === 1) c.lerp(col.acc, party); arches.setColorAt(i, c.multiplyScalar(0.55 + level[i] * 1.1));
      }
      arches.instanceColor.needsUpdate = true;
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
