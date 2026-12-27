// 교차로 하나의 주인 목록이 세 상황에서 어떻게 되는지 (3편 5절). 방향이 같으면 함께 쓰고 다르면 기다리고 앞 차가 빠지면 넘긴다
import { box, text, link, C, S, MUTED } from "../lib.mjs";
const els = [];
const W = 230, GAP = 40;
const rows = [
  { title: "방향이 같음", a: ["A", "남북", C.yellow], b: ["C", "남북", C.yellow], result: "남북 신호 함께 씀", bg: C.green, stroke: S.green },
  { title: "방향이 다름", a: ["A", "남북", C.yellow], b: ["B", "동서 대기", C.violet], bColor: S.orange, result: "남북 신호 유지", bg: C.orange, stroke: S.orange },
  { title: "앞 차가 빠짐", a: ["A", "빠짐", C.white], gone: true, b: ["B", "동서", C.violet], result: "동서 신호로 넘김", bg: C.blue, stroke: S.blue },
];
rows.forEach((r, i) => {
  const x = i * (W + GAP);
  els.push(text(x + W / 2 - r.title.replace(/ /g, "").length * 9 - 6, 0, r.title, { size: 18 }));
  els.push(box(x, 34, W, 146, "", { bg: C.white, stroke: MUTED, sw: 1 }));
  els.push(box(x + 20, 50, 46, 46, r.a[0], { size: 20, bg: r.a[2], ...(r.gone ? { stroke: MUTED, color: MUTED, dash: true } : {}) }));
  els.push(text(x + 84, 63, r.a[1], { size: 17, color: r.gone ? MUTED : S.green }));
  els.push(box(x + 20, 116, 46, 46, r.b[0], { size: 20, bg: r.b[2] }));
  els.push(text(x + 84, 129, r.b[1], { size: 17, color: r.bColor || S.green }));
  els.push(link(x + W / 2, 184, x + W / 2, 222, { color: r.stroke }));
  els.push(box(x, 228, W, 50, r.result, { size: 17, bg: r.bg, stroke: r.stroke }));
});
export default els;
