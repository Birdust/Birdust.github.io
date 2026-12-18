// A가 점유 중이면 B는 대기하고 A가 빠지면 평시로 돌리지 않고 바로 B의 현시로 고정한다
import { box, text, link, C, S, MUTED } from "../lib.mjs";

export default [
  box(0, 30, 130, 60, "평시", { bg: C.gray, round: true }),
  link(134, 60, 186, 60, { color: S.blue }), text(140, 34, "A 진입", { size: 16, color: S.blue }),
  box(190, 20, 190, 80, "A 현시 고정", { bg: C.blue }),
  text(200, 106, "B는 대기", { size: 16, color: S.violet }),
  link(384, 60, 456, 60, { color: S.orange }), text(394, 34, "A 통과", { size: 16, color: S.orange }),
  box(460, 20, 190, 80, "B 현시 고정", { bg: C.violet }),
  link(654, 60, 706, 60, { color: MUTED }), text(660, 34, "B 통과", { size: 16, color: MUTED }),
  box(710, 30, 130, 60, "평시", { bg: C.gray, round: true }),
  text(394, 106, "평시 해제 없이 넘김", { size: 16, color: S.green }),
];
