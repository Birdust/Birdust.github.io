// 1월 ROS 노드의 4분할 탐색. 중앙을 꼭짓점으로 하는 네 칸을 반경만큼씩 키우며 점수 높은 칸부터 훑는다
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const cx = 200, cy = 170, u = 40;
const sq = (k, o) => [
  box(cx - k * u, cy - k * u, k * u, k * u, "", o), box(cx, cy - k * u, k * u, k * u, "", o),
  box(cx - k * u, cy, k * u, k * u, "", o), box(cx, cy, k * u, k * u, "", o)];
export default [
  box(0, 0, 400, 340, "", { bg: C.gray, rough: 0, sw: 1 }),
  ...sq(3, { bg: "transparent", stroke: MUTED, dash: true, rough: 0 }),
  ...sq(2, { bg: "transparent", stroke: S.blue, dash: true, rough: 0 }),
  ...sq(1, { bg: C.white, stroke: S.blue, rough: 0 }),
  box(cx - 6, cy - 6, 12, 12, "", { shape: "ellipse", bg: S.red, stroke: S.red }),
  text(cx + 50, cy - 110, "0.9", { size: 18, color: S.green }),
  text(cx - 100, cy - 110, "0.6", { size: 18 }),
  text(cx - 100, cy + 80, "0.2", { size: 18, color: S.red }),
  text(cx + 50, cy + 80, "0.4", { size: 18 }),
  text(420, 40, "1 중앙이 비었으면 끝", { size: 16 }),
  text(420, 80, "2 중앙 둘레 네 칸 점수", { size: 16 }),
  text(420, 120, "3 높은 칸부터 왼쪽 위에서 훑기", { size: 16 }),
  text(420, 160, "4 없으면 반경만큼 키움", { size: 16 }),
];
