// 교차로 평면 위 45m 반경 원과 45도 방위 경계 / 직전 점과 직후 점으로 진입 남 진출 서
import { box, text, arrow, link, C, S } from "../lib.mjs";

const cx = 240, cy = 220;

const els = [

  // 4차로 십자 도로 배경
  box(cx - 42, 65, 84, 310, "", { bg: C.gray, stroke: "#ced4da", sw: 1 }),
  box(60, cy - 42, 360, 84, "", { bg: C.gray, stroke: "#ced4da", sw: 1 }),

  // 45m 반경 원
  box(cx - 115, cy - 115, 230, 230, "", {
    shape: "ellipse",
    bg: "transparent",
    stroke: S.orange,
    dash: true,
    sw: 2.5,
  }),
  text(cx + 95, cy - 138, "반경 45m", { size: 15, color: S.orange }),

  // 45도 대각선 경계선 (동서남북 구분 기준)
  arrow(cx - 135, cy - 135, [[270, 270]], { line: true, dash: true, color: S.violet, sw: 1.5 }),
  arrow(cx - 135, cy + 135, [[270, -270]], { line: true, dash: true, color: S.violet, sw: 1.5 }),
  text(cx + 138, cy - 92, "45도 경계", { size: 13, color: S.violet }),

  // 동서남북 라벨 (도로 끝 바깥에 배치)
  text(cx - 10, 42, "북", { size: 16, color: S.gray }),
  text(cx - 10, 382, "남", { size: 16, color: S.gray }),
  text(30, cy - 10, "서", { size: 16, color: S.gray }),
  text(430, cy - 10, "동", { size: 16, color: S.gray }),

  // 교차로 중심점
  box(cx - 12, cy - 12, 24, 24, "", { shape: "ellipse", bg: C.yellow, stroke: S.orange, sw: 2 }),

  // 주행 경로: 남쪽 P1 -> 교차로 -> 서쪽 P2 (좌회전)
  box(cx - 10, cy + 88, 20, 20, "", { shape: "ellipse", bg: C.blue, stroke: S.blue }),
  text(cx + 52, cy + 88, "P1 직전 점", { size: 14, color: S.blue }),
  link(cx, cy + 88, cx, cy + 12, { color: S.blue, sw: 3 }),

  link(cx - 12, cy, cx - 90, cy, { color: S.green, sw: 3 }),
  box(cx - 110, cy - 10, 20, 20, "", { shape: "ellipse", bg: C.green, stroke: S.green }),
  text(cx - 175, cy + 52, "P2 직후 점", { size: 14, color: S.green }),

  // 오른쪽: 진입 남 / 진출 서 → 매핑 테이블 → 좌회전 현시
  link(465, 215, 535, 215, { color: S.blue, sw: 2 }),
  box(535, 160, 300, 50, "진입 남 / 진출 서", { bg: C.white, stroke: S.blue, size: 18 }),
  link(685, 210, 685, 240, { color: S.orange }),
  box(535, 240, 300, 50, "(교차로 / 남 / 서) → 좌회전 현시", { bg: C.yellow, stroke: S.orange, size: 16 }),
];

export default els;
