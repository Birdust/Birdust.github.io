// 방향 매핑 테이블: 교차로 진입 진출을 키로 현시를 적고 신호가 바뀌면 행 하나만 고친다. 대신 교차로마다 16칸을 직접 채운다 (1편 5절)
import { box, text, link, C, S, MUTED, INK } from "../lib.mjs";
const els = [];
const RH = 44, W1 = 90, W2 = 80, W3 = 80, W4 = 80;
const row = (y, vals, o = {}) => {
  let x = 0;
  [W1, W2, W3, W4].forEach((w, i) => {
    els.push(box(x, y, w, RH, vals[i], { size: 16, bg: o.bg || C.white, stroke: o.stroke || INK, sw: o.sw || 1.5 }));
    x += w;
  });
};
row(0, ["교차로", "진입", "진출", "현시"], { bg: C.gray });
row(RH, ["A", "남", "서", "3"]);
row(2 * RH, ["A", "남", "북", "1"], { bg: C.yellow, stroke: S.orange, sw: 3 });
row(3 * RH, ["B", "동", "남", "5"]);
row(4 * RH, ["...", "", "", ""]);
els.push(box(460, 2 * RH - 4, 170, 52, "현시 하나 바뀜", { size: 16, bg: C.yellow }));
els.push(link(460, 2 * RH + 22, 336, 2 * RH + 22, { color: S.orange, sw: 2.5 }));
els.push(text(350, 2 * RH + 50, "행 하나만 고침", { size: 15, color: S.orange }));
els.push(box(0, 5 * RH + 30, 330, 50, "교차로마다 4 × 4 = 16칸 직접 채움", { size: 16, bg: C.orange, stroke: S.orange }));
export default els;
