// IMU는 기체가 얼마나 기울었고 어느 쪽으로 빨라지는지를 잰다. 영상과 같은 순간의 값이 있어야 화면을 땅 좌표로 바꿀 수 있다
import { box, text, link, arrow, C, S, MUTED } from "../lib.mjs";

const G = 300;
export default [
  // 수평 드론
  box(40, 80, 160, 26, "드론", { bg: C.gray, size: 14 }),
  box(100, 108, 40, 24, "IMU", { bg: C.green, size: 13 }),
  link(120, 134, 120, G, { dash: true, color: MUTED, sw: 1 }),
  text(60, 40, "기울기 0도", { size: 16, color: S.blue }),
  // 기운 드론
  { ...box(380, 80, 160, 26, "드론", { bg: C.gray, size: 14 }), angle: 0.1745 },
  { ...box(436, 108, 40, 24, "IMU", { bg: C.green, size: 13 }), angle: 0.1745 },
  link(460, 134, 510, G, { dash: true, color: S.red, sw: 1 }),
  link(460, 134, 460, G, { dash: true, color: MUTED, sw: 1 }),
  text(400, 40, "기울기 10도", { size: 16, color: S.violet }),
  arrow(560, 70, [[30, 30], [0, 60]], { curve: true, color: S.violet }),
  text(600, 100, "회전", { size: 15, color: S.violet }),
  link(570, 160, 640, 160, { color: S.orange }),
  text(585, 170, "가속", { size: 15, color: S.orange }),
  link(0, G, 640, G, { line: true, sw: 3 }),
  text(470, G + 10, "카메라가 보는 곳", { size: 14, color: S.red }),
  text(100, G + 10, "바로 아래", { size: 14, color: MUTED }),
];
