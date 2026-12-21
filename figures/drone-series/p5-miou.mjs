// IoU = 정답과 모델이 칠한 곳의 겹친 넓이 / 합친 넓이. 이름마다 구해 평균 낸 것이 mIoU
import { box, text, C, S, MUTED } from "../lib.mjs";

export default [
  box(0, 30, 160, 120, "", { bg: C.green, stroke: S.green, fill: "hachure" }),
  box(80, 70, 160, 120, "", { bg: C.blue, stroke: S.blue, fill: "hachure" }),
  text(0, 0, "정답", { size: 17, color: S.green }),
  text(160, 200, "모델이 칠한 곳", { size: 17, color: S.blue }),

  text(330, 20, "겹친 넓이", { size: 17 }),
  box(330, 56, 80, 80, "", { bg: C.violet, stroke: S.violet }),
  text(440, 82, "÷", { size: 28 }),
  text(490, 20, "합친 넓이", { size: 17 }),
  box(490, 50, 80, 60, "", { bg: C.violet, stroke: S.violet }),
  box(530, 80, 80, 60, "", { bg: C.violet, stroke: S.violet }),
  text(330, 170, "= IoU", { size: 18, color: S.violet }),
  text(330, 200, "이름마다 평균 = mIoU", { size: 16, color: MUTED }),
];
