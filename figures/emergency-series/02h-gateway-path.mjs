// 긴급차 서버가 보낸 고정과 해제 명령은 게이트웨이를 거쳐 교차로마다 있는 제어기로 가고 제어기가 신호등을 바꾼다 (2편 1절)
import { box, text, link, C, S, MUTED } from "../lib.mjs";
const els = [];
// 서버 쪽 프로그램
els.push(box(0, 60, 150, 70, "긴급차 서버", { size: 17, bg: C.blue, stroke: S.blue }));
els.push(text(44, 140, "프로그램", { size: 14, color: MUTED }));
els.push(link(150, 95, 270, 95));
els.push(text(172, 68, "고정 / 해제", { size: 14, color: MUTED }));
els.push(box(270, 60, 150, 70, "게이트웨이", { size: 18, bg: C.violet, stroke: S.violet, sw: 3 }));
els.push(text(314, 140, "프로그램", { size: 14, color: MUTED }));
// 교차로 장비
[["A", 0], ["B", 120]].forEach(([name, y]) => {
  els.push(link(420, 95, 520, y + 35));
  els.push(box(520, y, 150, 70, `교차로 ${name}\n제어기`, { size: 16, bg: C.gray }));
  els.push(link(670, y + 35, 730, y + 35));
  // 신호등
  els.push(box(730, y + 12, 110, 46, "", { bg: C.white }));
  [C.red, C.yellow, C.green].forEach((c, i) =>
    els.push(box(740 + i * 32, y + 22, 26, 26, "", { shape: "ellipse", bg: c })));
});
els.push(text(558, 200, "교차로 장비", { size: 14, color: MUTED }));
els.push(text(764, 200, "신호등", { size: 14, color: MUTED }));
export default els;
