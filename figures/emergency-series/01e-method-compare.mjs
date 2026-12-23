// 5절 움직임을 현시 번호로 바꾸는 방법 네 가지 비교. 좋은 칸 초록 / 나쁜 칸 빨강 / 조건 칸 회색
import { box, text, C, S, INK } from "../lib.mjs";

const cols = [
  ["코드 분기", false],
  ["각도 규칙", false],
  ["맵 매칭", false],
  ["매핑 테이블", true],
];
const rows = [
  ["교차로마다\n다른 현시", [["가능", "g"], ["어려움", "r"], ["가능", "g"], ["가능", "g"]]],
  ["바꿀 때", [["배포", "r"], ["배포", "r"], ["지도 갱신", "r"], ["행 수정", "g"]]],
  ["준비", [["없음", "g"], ["없음", "g"], ["도로 지도와\n라이브러리", "r"], ["조합마다\n직접 입력", "r"]]],
  ["틀리기 쉬운 곳", [["분기가\n늘어날수록", "n"], ["현시 구성이\n다른 교차로", "n"], ["지도와 현장이\n다를 때", "n"], ["사람이 채운 값", "n"]]],
];
const LW = 160, W = 190, G = 12, H = 64;
const bg = { g: C.green, r: C.red, n: C.gray };
const els = [];
cols.forEach(([name, pick], j) => {
  const x = LW + G + j * (W + G);
  els.push(box(x, 0, W, 50, name, pick ? { bg: C.blue, stroke: S.blue, sw: 4, size: 18 } : { bg: C.white, size: 18 }));
});
rows.forEach(([label, cells], i) => {
  const y = 50 + G + i * (H + G);
  els.push(box(0, y, LW, H, label, { bg: C.white, size: 16, stroke: "transparent" }));
  cells.forEach(([t, k], j) => {
    const x = LW + G + j * (W + G);
    els.push(box(x, y, W, H, t, { bg: bg[k], size: 16 }));
  });
});
const y = 50 + G + rows.length * (H + G) + 14;
els.push(box(LW + G, y, 22, 22, "", { bg: C.green }));
els.push(text(LW + G + 30, y, "유리", { size: 15, color: INK }));
els.push(box(LW + G + 110, y, 22, 22, "", { bg: C.red }));
els.push(text(LW + G + 140, y, "불리", { size: 15, color: INK }));
els.push(box(LW + G + 220, y, 22, 22, "", { bg: C.gray }));
els.push(text(LW + G + 250, y, "약점이 생기는 곳", { size: 15, color: INK }));
export default els;
