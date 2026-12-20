// ArUco 마커 크기별로 1280 × 720 화면 20장 중 몇 장을 찾았는지 (막대 높이 1장 = 10px)
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const base = 260;
const bars = [
  ["12화소", 0, "0.27m"],
  ["16화소", 2, "0.36m"],
  ["20화소", 17, "0.45m"],
  ["24화소", 20, "0.54m"],
  ["32화소", 20, "0.71m"],
];
const out = [
  link(40, base, 760, base, { line: true, sw: 2 }),
  text(-60, base + 14, "마커 한 변", { size: 14, color: MUTED }),
  text(-60, base + 44, "10m 실제", { size: 14, color: MUTED }),
];
bars.forEach(([name, n, real], i) => {
  const x = 80 + i * 140;
  const h = n * 10;
  const good = n >= 17;
  if (h > 0) out.push(box(x, base - h, 80, h, "", { bg: good ? C.green : C.orange, stroke: good ? S.green : S.orange }));
  out.push(text(x + 18, base - h - 28, `${n} / 20`, { size: 16, color: good ? S.green : S.orange }));
  out.push(text(x + 10, base + 14, name, { size: 16 }));
  out.push(text(x + 14, base + 44, real, { size: 15, color: MUTED }));
});
export default out;
