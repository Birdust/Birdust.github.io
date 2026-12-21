// 3×3 필터 하나가 입력 3채널을 한꺼번에 훑어 출력 한 장 / 필터 64개면 출력 64채널 (2절)
import { box, text, link, C, S, MUTED } from "../lib.mjs";

// 뒤에서 앞으로 겹친 정사각형 더미. 맨 앞 왼쪽 위가 (x y)
function stack(x, y, s, n, d, o) {
  const els = [];
  for (let i = n - 1; i >= 0; i--) els.push(box(x + i * d, y - i * d, s, s, "", { sw: 2, ...o }));
  return els;
}
// 3×3 눈금이 있는 필터 한 장
function filter(x, y, s) {
  const els = stack(x, y, s, 3, 8, { bg: C.blue, stroke: S.blue });
  for (let i = 1; i < 3; i++) {
    els.push(link(x + (s * i) / 3, y, x + (s * i) / 3, y + s, { line: true, color: S.blue, sw: 1, rough: 0 }));
    els.push(link(x, y + (s * i) / 3, x + s, y + (s * i) / 3, { line: true, color: S.blue, sw: 1, rough: 0 }));
  }
  return els;
}

const IX = 0, IY = 140, IS = 160;
const FX = 290, F1Y = 60, F2Y = 290, FS = 54;
const OX = 520;

export default [
  // 입력
  ...stack(IX, IY, IS, 3, 14, { bg: C.gray, stroke: MUTED }),
  box(IX + 18, IY + 18, 48, 48, "", { bg: "transparent", stroke: S.blue, sw: 3, dash: true }),
  text(IX + 20, IY + IS + 16, "입력 3채널", { size: 20 }),

  // 필터 1개
  link(IX + IS + 36, IY + 40, FX - 14, F1Y + 30, {}),
  ...filter(FX, F1Y, FS),
  text(FX - 20, F1Y + FS + 14, "3×3×3 = 27", { size: 18, color: S.blue }),
  text(FX - 6, F1Y - 52, "필터 1개", { size: 20, color: S.blue }),
  link(FX + FS + 34, F1Y + FS / 2 - 8, OX - 10, F1Y + 30, {}),
  box(OX, F1Y - 30, 110, 110, "", { bg: C.blue, stroke: S.blue }),
  text(OX + 4, F1Y + 92, "출력 1채널", { size: 20, color: S.blue }),

  // 필터 64개
  link(IX + IS + 36, IY + IS - 30, FX - 14, F2Y + 20, {}),
  ...filter(FX, F2Y, FS),
  ...filter(FX + 26, F2Y + 26, FS),
  ...filter(FX + 52, F2Y + 52, FS),
  text(FX - 6, F2Y - 52, "필터 64개", { size: 20, color: S.blue }),
  link(FX + FS + 80, F2Y + 50, OX - 10, F2Y + 50, {}),
  ...stack(OX, F2Y + 20, 110, 6, 10, { bg: C.blue, stroke: S.blue }),
  text(OX + 4, F2Y + 142, "출력 64채널", { size: 20, color: S.blue }),
];
