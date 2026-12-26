// 장애를 넣은 뒤 고정이 풀리기까지 걸린 시간: 서버 강제 종료 0.2~0.3초 / 서버 일시정지 6~7초 / 네트워크 차단 9.9초 (2편 4절. 개발 서버에서 실제 제어기로 측정)
import { box, text, link, C, S, MUTED } from "../lib.mjs";
const els = [];
const X0 = 160, K = 40, RH = 76, H = 44;
els.push(text(X0 - 24, -34, "장애 발생", { size: 14, color: S.red }));
const rows = [
  ["서버 강제 종료", 0.3, "0.2~0.3초 뒤 해제", "대기 서버 승격"],
  ["서버 일시정지", 6, "6~7초 뒤 해제", "대기 서버 승격"],
  ["네트워크 차단", 9.9, "9.9초 뒤 해제", ""],
];
rows.forEach(([name, t, lab, sub], i) => {
  const y = i * RH;
  els.push(text(0, y + 12, name, { size: 17 }));
  els.push(box(X0, y, t * K, H, t > 1 ? "신호 고정 남음" : "", { size: 15, bg: C.red, stroke: S.red }));
  let end = X0 + t * K;
  if (t === 6) { els.push(box(end, y, K, H, "", { bg: C.white, stroke: S.red, dash: true })); end += K; }
  els.push(text(end + 12, y + (sub ? 0 : 12), lab, { size: 16, color: S.green }));
  if (sub) els.push(text(end + 12, y + 24, sub, { size: 14, color: S.blue }));
});
const by = rows.length * RH;
els.push(link(X0, -10, X0, by, { color: S.red, dash: true, line: true }));
els.push(link(X0, by, X0 + 11 * K, by, { color: MUTED }));
[0, 5, 10].forEach((t) => els.push(text(X0 + t * K - 8, by + 8, `${t}초`, { size: 14, color: MUTED })));
export default els;
