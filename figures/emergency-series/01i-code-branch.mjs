// 코드에 분기로 적기: 교차로와 방향마다 if 문이 늘고 신호 하나를 바꿔도 코드 수정과 배포를 거친다 (1편 5절)
import { box, text, link, C, S, MUTED, INK } from "../lib.mjs";
const els = [];
els.push(box(0, 0, 400, 250, "", { bg: C.white, stroke: MUTED }));
els.push(text(14, 10, "코드", { size: 15, color: MUTED }));
const lines = ["A 남 → 서 이면 현시 3", "A 남 → 북 이면 현시 1", "B 동 → 남 이면 현시 5", "B 동 → 서 이면 현시 2", "..."];
lines.forEach((l, i) => els.push(text(24, 46 + i * 38, l, { size: 18, color: i === 4 ? MUTED : INK })));
els.push(box(0, 270, 400, 50, "교차로 수 × 16조합 = 분기 수천 개", { size: 17, bg: C.red, stroke: S.red }));
const y = 110;
els.push(box(470, y, 150, 56, "현시 하나 바뀜", { size: 17, bg: C.yellow }));
els.push(link(620, y + 28, 660, y + 28));
els.push(box(660, y, 130, 56, "코드 수정", { size: 17, bg: C.orange, stroke: S.orange }));
els.push(link(790, y + 28, 830, y + 28));
els.push(box(830, y, 110, 56, "배포", { size: 17, bg: C.orange, stroke: S.orange }));
export default els;
