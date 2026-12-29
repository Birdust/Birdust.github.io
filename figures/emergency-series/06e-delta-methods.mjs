// 세 가지 보내는 방법에서 3초째 메시지 하나를 놓쳤을 때 받는 쪽에 남는 것 (5편 2절)
// 전체 상태 매초: 다음 초에 회복하지만 소비자마다 전체가 감 / 바뀐 바이트 바이너리: 가장 작지만 구조를 알아야 읽음 / 바뀐 부분 JSON: 바로 읽지만 놓친 값은 틀린 채 남음
import { box, text, link, C, S, MUTED, INK } from "../lib.mjs";
const els = [];
const X0 = 250, SP = 130, RH = 150, RX = X0 + 4 * SP + 30;
["1초", "2초", "3초", "4초"].forEach((t, i) => els.push(text(X0 + i * SP + 20, 0, t, { size: 15, color: MUTED })));
const rows = [
  { name: "전체 상태 매초", pct: "100%", w: 110, lab: ["전체", "전체", "전체", "전체"],
    res: [["다음 초에 회복", C.green, S.green], ["소비자 수만큼 늘어남", C.orange, S.orange]] },
  { name: "바뀐 바이트 바이너리", pct: "1.3% 근처", w: 34, lab: ["01", "01", "01", "01"],
    res: [["가장 작음", C.green, S.green], ["구조를 알아야 읽음", C.orange, S.orange]] },
  { name: "바뀐 부분 JSON", pct: "13%", w: 70, lab: ["A", "C", "B", "A"],
    res: [["바로 읽음", C.green, S.green], ["B는 틀린 채 남음", C.red, S.red]] },
];
rows.forEach((r, i) => {
  const y = 40 + i * RH;
  els.push(text(0, y + 8, r.name, { size: 17 }));
  els.push(text(0, y + 36, r.pct, { size: 16, color: MUTED }));
  r.lab.forEach((t, j) => {
    const miss = j === 2;
    els.push(box(X0 + j * SP, y, r.w, 44, t, { size: 15, bg: miss ? C.white : C.gray, stroke: miss ? S.red : INK, dash: miss, sw: 1.5, color: miss ? S.red : INK }));
  });
  els.push(text(X0 + 2 * SP + r.w / 2 - 10, y + 50, "놓침", { size: 15, color: S.red }));
  els.push(link(X0 + 3 * SP + r.w + 8, y + 22, RX, y + 22, { color: MUTED }));
  r.res.forEach(([t, bg, sc], k) => els.push(box(RX, y - 8 + k * 50, 210, 42, t, { size: 15, bg, stroke: sc, sw: 1.5 })));
});
export default els;
