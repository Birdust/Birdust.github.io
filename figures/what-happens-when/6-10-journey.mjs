// 시리즈 세 편의 흐름: 키 입력과 주소 → DNS부터 HTML 받기까지 → 렌더링 (3편 마지막 정리)
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const parts = [
  ["1편", "키 입력과 주소", "자동완성 / URL / 퓨니코드", C.yellow, S.orange],
  ["2편", "주소에서 HTML까지", "DNS / TCP / TLS / HTTP", C.blue, S.blue],
  ["3편", "렌더링", "HTML에서 픽셀까지", "#e5dbff", S.violet],
];
const W = 270, H = 110, G = 50;
const els = [];
parts.forEach(([n, t, sub, bg, st], i) => {
  const x = i * (W + G);
  els.push(text(x + 8, 0, n, { size: 18, color: st }));
  els.push(box(x, 30, W, H, `${t}\n${sub}`, { bg, stroke: st, size: 18 }));
  if (i > 0) els.push(link(x - G + 4, 30 + H / 2, x - 4, 30 + H / 2, {}));
});
els.push(text(0, 170, "g 한 글자에서 검색창이 그려지기까지", { size: 18, color: MUTED }));
export default els;
