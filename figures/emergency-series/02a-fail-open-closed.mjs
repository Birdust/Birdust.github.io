// 서버가 죽었을 때 Fail-open은 긴급 고정을 그대로 두어 교차 방향이 계속 기다리고 Fail-closed는 고정을 풀어 평소 신호로 돌아간다 (2편 1절)
import { box, text, link, C, S, MUTED } from "../lib.mjs";
const els = [];
const lane = (y, name, res, sc, bc) => {
  els.push(text(0, y + 16, name, { size: 18, color: sc }));
  els.push(box(140, y, 150, 52, "서버 죽음", { size: 16, bg: C.gray }));
  els.push(link(290, y + 26, 340, y + 26));
  els.push(box(340, y, 380, 52, res, { size: 16, bg: bc, stroke: sc }));
};
lane(0, "Fail-open", "긴급 고정 그대로 / 교차 방향 계속 대기", S.red, C.red);
lane(80, "Fail-closed", "고정 해제 / 평소 신호 주기로", S.green, C.green);
export default els;
