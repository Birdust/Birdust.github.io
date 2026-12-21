// 최종 성능 지표 네 개. 목표는 모두 95% 이상
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const items = [["이미지 분할", 97], ["이미지 장애물 탐지", 100], ["이륙 전 장애물 탐지", 96], ["착륙 지점 도출", 98]];
const x0 = 230, k = 40; // 90%를 왼쪽 끝으로 두고 1%당 40px
const els = [];
items.forEach(([name, v], i) => {
  const y = i * 70;
  els.push(text(0, y + 12, name, { size: 18 }));
  els.push(box(x0, y, (v - 90) * k, 44, `${v}%`, { bg: C.green, size: 20, rough: 0 }));
});
export default [
  ...els,
  link(x0 + 5 * k, -20, x0 + 5 * k, 290, { line: true, dash: true, color: S.red }),
  text(x0 + 5 * k - 30, 296, "목표 95%", { size: 16, color: S.red }),
  text(x0 - 10, 296, "90%", { size: 14, color: MUTED }),
  text(x0 + 10 * k - 20, 296, "100%", { size: 14, color: MUTED }),
  text(x0 + 10 * k + 30, 120, "영상 50개\n라이다 50개", { size: 16, color: MUTED }),
];
