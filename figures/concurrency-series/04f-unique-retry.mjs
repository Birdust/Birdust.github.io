// 충돌하면 번호를 다시 받는다. 몰릴수록 뒤쪽 요청이 여러 번 헛돈다 (1편 6절)
import { box, text, link, C, S, MUTED } from "../lib.mjs";
const els = [];
[["요청 A", C.blue, [11]], ["요청 B", C.violet, [11, 12]], ["요청 C", C.yellow, [11, 12, 13]]].forEach(([name, bg, tries], i) => {
  const y = i * 68;
  els.push(box(0, y, 110, 48, name, { bg }));
  tries.forEach((v, j) => {
    const ok = j === tries.length - 1, x = 160 + j * 190;
    els.push(link(j ? x - 44 : 116, y + 24, x - 6, y + 24, { dash: j > 0 }));
    els.push(box(x, y, 140, 48, ok ? `${v} 저장` : `${v} 충돌`, { bg: ok ? C.green : C.red }));
  });
});
export default els;
