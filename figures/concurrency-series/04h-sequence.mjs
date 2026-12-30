// 시퀀스는 부를 때마다 다른 번호를 줘서 기다림도 충돌도 없다 (1편 6절)
import { box, text, link, C, S, MUTED } from "../lib.mjs";
const els = [box(230, 0, 180, 184, "시퀀스", { bg: C.blue })];
[["요청 A", C.blue, 11], ["요청 B", C.violet, 12], ["요청 C", C.yellow, 13]].forEach(([name, bg, v], i) => {
  const y = i * 68;
  els.push(box(0, y, 110, 48, name, { bg }), link(116, y + 24, 222, y + 24));
  els.push(link(416, y + 24, 522, y + 24), box(530, y, 140, 48, `${v} 저장`, { bg: C.green }));
});
export default els;
