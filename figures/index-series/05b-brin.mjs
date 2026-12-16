// BRIN: 페이지 묶음마다 최솟값과 최댓값만 적어 두고 찾는 값이 있을 수 없는 묶음은 건너뛴다
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const ranges = [["블록 0~127", "01:00~02:59"], ["블록 128~255", "03:00~04:59"], ["블록 256~383", "05:00~06:59"], ["블록 384~511", "07:00~08:59"]];
const els = [box(205, 0, 200, 50, "찾는 값 03:30", { bg: C.blue, stroke: S.blue, round: true, size: 18 })];
ranges.forEach(([b, t], i) => {
  const hit = i === 1;
  els.push(box(i * 205, 110, 190, 76, `${b}\n${t}`, { bg: hit ? C.green : C.gray, dash: !hit, size: 18, stroke: hit ? undefined : MUTED, color: hit ? undefined : MUTED }));
  if (!hit) els.push(text(i * 205 + 58, 196, "건너뜀", { size: 16, color: MUTED }));
});
els.push(link(305, 54, 300, 106, { color: S.blue }));
export default els;
