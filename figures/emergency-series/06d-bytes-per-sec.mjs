// 접속 하나가 1초에 받는 바이트: 지금 방식을 100%로 보면 실제로 바뀐 바이트 1.3% / 바뀐 부분만 JSON 13% (5편 2절)
import { box, text, link, C, S, MUTED } from "../lib.mjs";
const els = [];
const X0 = 260, K = 640 / 100, RH = 70;
const rows = [
  ["전체 상태 JSON 매초", 100, "100%", C.orange, S.orange],
  ["실제로 바뀐 바이트", 1.3, "1.3%", C.green, S.green],
  ["바뀐 부분만 JSON", 13, "13%", C.green, S.green],
];
rows.forEach(([name, v, pct, bg, sc], i) => {
  const y = i * RH;
  els.push(text(0, y + 10, name, { size: 17 }));
  els.push(box(X0, y, Math.max(v * K, 6), 40, "", { bg, stroke: sc, sw: 1.5 }));
  const inside = i === 0;
  els.push(text(inside ? X0 + v * K - 70 : X0 + Math.max(v * K, 6) + 12, y + 9, pct, { size: 17, color: sc }));
});
els.push(link(X0, rows.length * RH - 14, X0 + 640, rows.length * RH - 14, { color: MUTED }));
els.push(text(X0, rows.length * RH - 4, "접속 하나가 1초에 받는 양", { size: 14, color: MUTED }));
export default els;
