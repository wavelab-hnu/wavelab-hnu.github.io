/* Bowling lane, ball and pins as rigid bodies (Rapier). SI units: m, kg, s.
   x = right, y = up, the ball travels towards -z; the foul line is z = 0 and board 20 is x = 0. */
import { PINS } from "./aim.js";

export const LANE_W = 1.0541, BOARD = LANE_W / 39;
export const HEAD_Z = -18.288;               // 60 ft
export const ARROW_Z = HEAD_Z / 4;           // 4.57 m, so 1 board at the arrows is 4 boards at the head pin
export const GUTTER_W = 0.235, GUTTER_D = 0.09;
export const DECK_END = -19.42, PIT_Y = -0.45, PIT_END = -20.7;
export const BALL_R = 0.108, BALL_M = 5.4;   // 12 lb house ball
export const SPEED = 7.2;                    // m/s (26 km/h)
export const DT = 1 / 240;
const SPACING = 0.3048;

export const boardX = (b) => (20 - b) * BOARD;
export const xBoard = (x) => 20 - x / BOARD;
export const PIN_POS = PINS.map(([b, r]) => ({ x: Math.round((20 - b) / 5.62) * SPACING / 2, z: HEAD_Z - r * SPACING * Math.sqrt(3) / 2 }));

// Pin outline: [height, radius]
export const PIN_H = 0.381, PIN_COM = 0.146;
export const PIN_PROFILE = [[0, .0258], [.019, .0359], [.0572, .0496], [.0857, .0573], [.1143, .0605], [.1492, .0580], [.1842, .0470],
  [.2191, .0314], [.2381, .0250], [.2540, .0228], [.2762, .0237], [.2985, .0266], [.3207, .0306], [.3429, .0323], [.3600, .0290], [.3730, .0190], [.381, .0040]];
const PIN_M = 1.53, PIN_IXZ = 0.0142, PIN_IY = 0.0019;

function hullPoints(from, to) {
  const pts = [], n = 20;
  PIN_PROFILE.filter(([h]) => h >= from && h <= to).forEach(([h, r]) => {
    for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; pts.push(r * Math.cos(a), h, r * Math.sin(a)); }
  });
  return new Float32Array(pts);
}

export function createSim(R, standing) {
  const world = new R.World({ x: 0, y: -9.81, z: 0 });
  world.timestep = DT;
  world.integrationParameters.numSolverIterations = 8;

  const box = (cx, cy, cz, hx, hy, hz, friction, restitution) =>
    world.createCollider(R.ColliderDesc.cuboid(hx, hy, hz).setTranslation(cx, cy, cz).setFriction(friction).setRestitution(restitution));
  const len = -DECK_END + 1, mid = DECK_END / 2 + 0.5;
  box(0, -0.5, mid, LANE_W / 2, 0.5, len / 2, 0.12, 0.2);
  for (const s of [-1, 1]) {
    const gx = s * (LANE_W + GUTTER_W) / 2, wx = s * (LANE_W / 2 + GUTTER_W + 0.05);
    box(gx, -GUTTER_D - 0.25, mid, GUTTER_W / 2, 0.25, len / 2, 0.1, 0);
    box(wx, -0.2, mid, 0.05, 0.25, len / 2, 0.1, 0);                       // low divider along the lane
    box(wx, 0.1, (-17.6 + PIT_END) / 2, 0.05, 0.9, (-17.6 - PIT_END) / 2, 0.2, 0.45); // kickbacks beside the pins
  }
  box(0, PIT_Y - 0.1, (DECK_END + PIT_END) / 2, 1, 0.1, (DECK_END - PIT_END) / 2 + 0.2, 0.9, 0);
  box(0, 0.4, PIT_END - 0.1, 1, 1.2, 0.1, 0.8, 0.02);                      // cushion

  const low = hullPoints(.019, .2540), top = hullPoints(.2540, PIN_H);
  const pins = PIN_POS.map((p, i) => {
    if (!standing.includes(i + 1)) return null;
    const body = world.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(p.x, 0, p.z).setCcdEnabled(true).setAngularDamping(0.15)
      .setAdditionalMassProperties(PIN_M, { x: 0, y: PIN_COM, z: 0 }, { x: PIN_IXZ, y: PIN_IY, z: PIN_IXZ }, { x: 0, y: 0, z: 0, w: 1 }));
    // A flat cylinder as the foot: standing on a many-sided hull makes the pin creep and fall by itself
    const foot = R.ColliderDesc.cylinder(0.0095, 0.0258).setTranslation(0, 0.0095, 0);
    for (const c of [foot, R.ColliderDesc.convexHull(low), R.ColliderDesc.convexHull(top)])
      world.createCollider(c.setDensity(0).setFriction(0.3).setRestitution(0.6), body);
    body.sleep();
    return body;
  });

  let spin = 0, ball = null, t = 0, impactT = null, passX = null, gutter = false, prev = null, result = null;

  // hook: sideways acceleration (m/s², + = left) on the last half of the lane, where a real lane has no oil
  function release(x0, aimX, speed = SPEED, hook = 0) {
    spin = hook;
    const dx = aimX - x0, dz = ARROW_Z, k = speed / Math.hypot(dx, dz), vx = dx * k, vz = dz * k;
    ball = world.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(x0, BALL_R, 0).setCcdEnabled(true)
      .setLinvel(vx, 0, vz).setAngvel({ x: vz / BALL_R, y: 0, z: -vx / BALL_R }));   // pure rolling: no hook
    world.createCollider(R.ColliderDesc.ball(BALL_R).setMass(BALL_M).setFriction(0.15).setRestitution(0.35), ball);
  }

  const upY = (q) => 1 - 2 * (q.x * q.x + q.z * q.z);
  const isDown = (body, i) => {
    const p = body.translation();
    return upY(body.rotation()) < 0.8 || p.y < -0.03 || p.y > 0.1 || Math.abs(p.x) > LANE_W / 2;
  };
  const downPins = () => pins.flatMap((b, i) => (b && isDown(b, i) ? [i + 1] : []));

  function step() {
    if (spin && ball && !gutter && impactT === null && ball.translation().z < HEAD_Z / 2) {
      const v = ball.linvel(), vx = v.x - spin * DT;
      ball.setLinvel({ x: vx, y: v.y, z: v.z }, true); ball.setAngvel({ x: v.z / BALL_R, y: 0, z: -vx / BALL_R }, true);
    }
    world.step();
    t += DT;
    const b = ball && ball.translation();
    if (b) {
      if (!gutter && b.z > HEAD_Z + 0.4 && b.y < BALL_R - 0.03) gutter = true;
      // Where the path crosses the head-pin line, read before the ball can touch a pin and extended along its velocity
      if (passX === null && !gutter && prev && b.z <= HEAD_Z + 0.2) passX = b.x + (b.x - prev.x) / (b.z - prev.z) * (HEAD_Z - b.z);
      if (impactT === null && (b.z < DECK_END || pins.some((p) => p && !p.isSleeping()))) impactT = t;
      prev = { x: b.x, z: b.z };
    }
    if (!result && b && b.z < DECK_END) {
      const calm = pins.every((p) => {
        if (!p || p.translation().y < -0.03) return true;
        const v = p.linvel(), w = p.angvel();
        return Math.hypot(v.x, v.y, v.z) < 0.04 && Math.hypot(w.x, w.y, w.z) < 0.25;
      });
      if ((calm && t > impactT + 0.8) || t > impactT + 7) {
        const down = downPins();
        result = { down, left: standing.filter((n) => !down.includes(n)), gutter, passBoard: passX === null ? null : xBoard(passX) };
      }
    }
    if (!result && t > 14) { const down = downPins(); result = { down, left: standing.filter((n) => !down.includes(n)), gutter, passBoard: passX === null ? null : xBoard(passX) }; }
  }

  return { pins, release, step, downPins, free: () => world.free(),
    get ball() { return ball; }, get time() { return t; }, get impactT() { return impactT; }, get result() { return result; } };
}
