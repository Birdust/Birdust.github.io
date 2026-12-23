// 매핑 테이블과 API로 받은 교차로 목록을 서버가 켜질 때 양쪽으로 맞춰 보고 한쪽에만 있는 교차로를 경고 로그로 남긴다 (1편 7절)
import { box, text, link, C, S, MUTED, INK } from "../lib.mjs";
const els = [];
const RH = 42;
const list = (x, title, items, bg, bad) => {
  els.push(box(x - 20, 0, 220, 70 + items.length * RH + 20, "", { bg: C.white, stroke: MUTED, dash: true }));
  els.push(text(x - 8, 10, title, { size: 15, color: MUTED }));
  items.forEach((t, i) => {
    const isBad = bad.includes(t);
    els.push(box(x, 50 + i * RH, 180, RH, t, { size: 16, bg: isBad ? C.orange : bg, stroke: isBad ? S.orange : INK, sw: isBad ? 3 : 1.5 }));
  });
};
list(20, "우리 DB 매핑 테이블", ["교차로 A", "교차로 B", "교차로 Z"], C.yellow, ["교차로 Z"]);
list(460, "API로 받은 교차로 목록", ["교차로 A", "교차로 B", "교차로 C"], C.violet, ["교차로 C"]);
els.push(link(222, 120, 458, 120, { color: S.blue, sw: 2.5, both: true }));
els.push(text(262, 86, "서버 켤 때 대조", { size: 16, color: S.blue }));
els.push(link(110, 200, 300, 250, { color: S.orange, sw: 2.5 }));
els.push(link(550, 200, 400, 250, { color: S.orange, sw: 2.5 }));
els.push(box(220, 250, 260, 50, "한쪽에만 있음 경고 로그", { size: 16, bg: C.orange, stroke: S.orange }));
export default els;
