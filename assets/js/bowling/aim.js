/* Bowling aiming chart: the board arithmetic (right-handed, straight house ball, board 1 = right edge).
   No drawing and no physics here, so tools/bowling_check.mjs can run it in Node. */
export const FOOT_TO_BALL = 9;               // the ball is laid down 9 boards right of the middle of the left foot
export const FOOT_Z = 4.1;                   // where the bowler stands, 3.7-4.6 m behind the foul line
export const HARD_FOOT = 38;                 // a straight path that needs the foot beyond this board is not offered
export const RANGE = { foot: [10, 38], aim: [2, 35] };

// Pin centres: [board, row]
export const PINS = [[20, 0], [25.6, 1], [14.4, 1], [31.3, 2], [20, 2], [8.7, 2], [36.9, 3], [25.6, 3], [14.4, 3], [3.1, 3]];
const DIAG_FOOT = [22, 20, 24, 19, 22, 26, 17, 20, 24, 28];

export const half = (v) => Math.round(v * 2) / 2;
const row = (r) => 60 + 0.866 * r;           // distance to a pin row in feet (12-inch pin spacing)

// pins: standing pins, t: board to arrive at, r: row to arrive at, d: foot for the diagonal path, w: recommended (0 straight, 1 diagonal)
export const TARGETS = [{ id: "strike", pins: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], hit: [1, 3], t: 17.5, r: 0, d: 23, w: 0 }];
PINS.forEach((p, i) => TARGETS.push({ id: String(i + 1), pins: [i + 1], hit: [i + 1], t: p[0], r: p[1], d: DIAG_FOOT[i], w: [2, 4, 6, 7, 8, 10].includes(i + 1) ? 1 : 0 }));
[["2·7", 31.2, 1], ["3·10", 8.8, 1], ["4·7", 34.1, 2], ["6·10", 5.9, 2], ["2·4·7", 28.5, 1], ["3·6·10", 11.5, 1], ["2·4·5·8", 23.5, 1], ["1·2·4·7", 22.8, 0], ["1·3·6·10", 17.2, 0]]
  .forEach(([id, t, r]) => {
    const k = row(r) / 15, pins = id.split("·").map(Number);
    TARGETS.push({ id, pins, hit: pins, t, r, w: 1, d: Math.round((15 * k - t) / (k - 1)) + FOOT_TO_BALL });
  });

export const straightHard = (q) => q.t + FOOT_TO_BALL > HARD_FOOT;
export const solve = (q, way) => (way ? { foot: q.d, aim: 15 } : { foot: half(q.t) + FOOT_TO_BALL, aim: half(q.t) });
export const laydown = (foot) => foot - FOOT_TO_BALL;
export const arrival = (foot, aim) => 4 * aim - 3 * laydown(foot);      // board at the head-pin line
