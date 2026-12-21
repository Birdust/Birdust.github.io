// 같은 10화소 차이라도 작은 상자 쌍은 1−IOU 0.556 큰 상자 쌍은 0.093이다 (6절 앵커 크기는 군집화로)
// 계산: 중심을 맞춘 두 정사각형 IOU = 작은 넓이 / 큰 넓이. 400/900 = 0.444 / 40000/44100 = 0.907
// 유클리드 거리 = √(10² + 10²) = 14.1. 그림은 두 쌍 모두 같은 배율(1화소 = 1.4)
import { box, text, C, S, MUTED } from "../lib.mjs";

const SC = 1.4, MID = 170; // 상자 중심 높이
function pair(cx, a, b) {
  const sa = a * SC, sb = b * SC;
  return [
    box(cx - sb / 2, MID - sb / 2, sb, sb, "", { bg: "transparent", stroke: S.blue, sw: 2, dash: true, rough: 0 }),
    box(cx - sa / 2, MID - sa / 2, sa, sa, "", { bg: C.green, stroke: S.green, sw: 2, rough: 0 }),
  ];
}
const tl = (cx, y, t, color) => text(cx - t.length * 5, y, t, { size: 18, color });

const L = 110, R = 470;
export default [
  ...pair(L, 20, 30),
  tl(L, MID - 21 - 30, "30×30", S.blue),
  tl(L, MID + 21 + 8, "20×20", S.green),

  ...pair(R, 200, 210),
  tl(R, MID - 147 - 30, "210×210", S.blue),
  tl(R, MID + 147 + 8, "200×200", S.green),

  text(L - 60, 360, "유클리드 14.1", { size: 18, color: MUTED }),
  text(L - 60, 390, "1−IOU 0.556", { size: 22, color: S.orange }),
  text(R - 60, 360, "유클리드 14.1", { size: 18, color: MUTED }),
  text(R - 60, 390, "1−IOU 0.093", { size: 22, color: S.orange }),
];
