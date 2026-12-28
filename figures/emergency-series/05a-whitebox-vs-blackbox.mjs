// 서버 안의 점유 변수만 보면 통과지만 게이트웨이에 해제 프레임이 왔는지 보면 실패다
import { box, text, link, C, S, MUTED } from "../lib.mjs";

export default [
  box(0, 60, 170, 60, "강제 종료 주입", { bg: C.gray }),
  link(174, 80, 246, 40), link(174, 100, 246, 150),
  box(250, 10, 230, 60, "서버 점유 변수", { bg: C.white }),
  text(250, 76, "안에서 보기", { size: 16, color: MUTED }),
  box(250, 120, 230, 60, "게이트웨이 수신", { bg: C.white }),
  text(250, 186, "밖에서 보기", { size: 16, color: MUTED }),
  link(484, 40, 556, 40, { color: S.green }), link(484, 150, 556, 150, { color: S.red }),
  box(560, 10, 200, 60, "비었음 → 통과", { bg: C.green }),
  box(560, 120, 200, 60, "해제 0건 → 실패", { bg: C.red }),
];
