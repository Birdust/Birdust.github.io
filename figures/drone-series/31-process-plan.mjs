// 2023년 11월 20일 노트에 적은 착륙 지점 탐지 과정
import { box, link, C, S } from "../lib.mjs";

const steps = ["3D 지도 만들기", "땅 이름 칠하기", "중앙 후보", "대안 후보 찾기", "경로 계산", "이동", "다시 확인", "착륙"];
const els = [];
steps.forEach((s, i) => {
  const col = i % 4, row = Math.floor(i / 4);
  const x = col * 190, y = row * 110;
  els.push(box(x, y, 160, 56, s, { bg: i < 2 ? C.yellow : C.blue, size: 16 }));
  if (col < 3) els.push(link(x + 164, y + 28, x + 186, y + 28));
});
els.push(link(650, 60, 650, 80, { line: true }));
els.push(link(650, 80, 80, 80, { line: true }));
els.push(link(80, 80, 80, 106));
export default els;
