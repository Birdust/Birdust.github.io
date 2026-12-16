// 힙 페이지 네 개와 행 위치 (2,3)을 가리키는 인덱스 항목
import { box, link, C, S } from "../lib.mjs";

const els = [];
for (let p = 0; p < 4; p++) {
  const x = p * 230;
  els.push(box(x, 0, 200, 46, `페이지 ${p}`, { bg: C.gray }));
  for (let r = 1; r <= 3; r++) {
    const hit = p === 2 && r === 3;
    els.push(box(x, 46 * r, 200, 46, `행 (${p},${r})`, { bg: hit ? C.blue : C.white, stroke: hit ? S.blue : undefined, sw: hit ? 3 : 2, size: 18 }));
  }
}
els.push(box(0, 262, 270, 58, "인덱스  키 42 → (2,3)", { bg: C.blue, stroke: S.blue, round: true }));
els.push(link(250, 262, 520, 192, { color: S.blue }));
export default els;
