// 장애마다 서버가 끊김을 알아챈 시간: 프로세스 강제 종료는 FIN으로 0.05초 / 일시정지와 네트워크 끊기는 하트비트로 10초 / 하트비트 없이 네트워크 끊기는 40초 기다려도 모름 (2편 2절)
import { box, text, link, C, S, MUTED } from "../lib.mjs";
const els = [];
const X0 = 230, K = 14, RH = 60;
const rows = [
  ["프로세스 강제 종료", 0.05, "0.05초 FIN", S.green, C.green],
  ["일시정지", 10, "10초 하트비트", S.orange, C.orange],
  ["네트워크 끊기", 10, "10초 하트비트", S.orange, C.orange],
  ["네트워크 끊기 하트비트 없음", 40, "40초 지나도 모름", S.red, C.red],
];
rows.forEach(([name, t, lab, sc, bc], i) => {
  const y = i * RH;
  els.push(text(0, y + 12, name, { size: 16 }));
  const w = Math.max(t * K, 6);
  els.push(box(X0, y, w, 40, "", { bg: bc, stroke: sc, sw: 1.5, dash: t === 40 }));
  els.push(text(X0 + w + 12, y + 10, lab, { size: 16, color: sc }));
});
els.push(link(X0, rows.length * RH, X0 + 45 * K, rows.length * RH, { color: MUTED }));
[0, 10, 20, 30, 40].forEach((t) => els.push(text(X0 + t * K - 8, rows.length * RH + 8, `${t}초`, { size: 14, color: MUTED })));
export default els;
