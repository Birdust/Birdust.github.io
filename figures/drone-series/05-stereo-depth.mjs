// 스테레오 카메라는 두 눈 사이 거리와 시차로 깊이를 잰다
import { box, text, link, arrow, C, S, MUTED } from "../lib.mjs";

export default [
  box(200, 0, 60, 36, "왼쪽", { bg: C.blue, size: 14 }),
  box(320, 0, 60, 36, "오른쪽", { bg: C.blue, size: 14 }),
  link(230, 50, 350, 50, { both: true, color: MUTED, sw: 1 }),
  text(250, 56, "기선 12cm", { size: 14, color: MUTED }),
  arrow(230, 38, [[60, 260]], { line: true, dash: true, color: S.blue }),
  arrow(350, 38, [[-60, 260]], { line: true, dash: true, color: S.blue }),
  box(270, 298, 40, 30, "", { shape: "ellipse", bg: C.red }),
  text(320, 300, "땅의 한 점", { size: 16 }),
  text(410, 150, "10m 아래", { size: 16, color: MUTED }),

  box(560, 40, 300, 54, "시차 = 두 영상에서 어긋난 화소", { bg: C.yellow, size: 15 }),
  box(560, 120, 300, 54, "깊이 = 초점거리 × 기선 ÷ 시차", { bg: C.green, size: 15 }),
  box(560, 200, 300, 54, "10m에서 시차 2.8화소", { bg: C.orange, size: 15 }),
  box(560, 280, 300, 54, "1화소 틀리면 2.6m 틀림", { bg: C.red, size: 15 }),
  text(560, 345, "672 폭 영상 기준", { size: 14, color: MUTED }),
];
