// 일곱 번의 촬영: 월 / 기록된 촬영 수 / 머무른 높이(호버링)
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const F = [
  ["1차", "12월", 4, "10 / 15 / 8m", "전부", C.red],
  ["2차", "12월", 4, "7m에서 5m", "토픽 4개", C.green],
  ["3차", "1월", 9, "7m", "+ 포인트 클라우드", C.orange],
  ["4차", "1월", 5, "10~12m", "알 수 없음", C.gray],
  ["5차", "2월", 12, "7m", "알 수 없음", C.gray],
  ["6차", "2월", 11, "7m", "알 수 없음", C.gray],
  ["7차", "3월", 13, "9 / 9.7m", "SVO", C.blue],
];
const W = 130;
const els = [
  text(-110, 40, "촬영 수", { size: 15, color: MUTED }),
  text(-110, 130, "호버링", { size: 15, color: MUTED }),
];
F.forEach(([n, m, c, h, rec, bg], i) => {
  const x = i * W;
  els.push(text(x + 30, -40, `${n} ${m}`, { size: 16 }));
  els.push(box(x + 20, 100 - c * 7, 60, c * 7, "", { bg: C.yellow, rough: 0 }));
  els.push(text(x + 40, 100 - c * 7 - 24, String(c), { size: 15 }));
  els.push(text(x + 10, 130, h, { size: 14, color: S.violet }));
});
els.push(link(0, 100, F.length * W - 10, 100, { line: true, color: MUTED }));
export default els;
