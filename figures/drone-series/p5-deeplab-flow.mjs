// DeepLabv3+ 구조. 줄이며 특징 뽑기 / 여러 간격 합성곱을 나란히(ASPP) / 디코더로 다시 키우며 경계 되살리기
import { box, text, link, arrow, C, S, MUTED } from "../lib.mjs";

export default [
  box(0, 110, 100, 60, "영상", { bg: C.gray, size: 17 }),
  link(102, 140, 138, 140),
  box(140, 100, 140, 80, "줄이며\n특징 뽑기", { bg: C.blue, size: 16 }),
  link(282, 140, 318, 140),
  box(320, 0, 170, 280, "", { bg: "transparent", stroke: S.violet, dash: true }),
  text(330, -30, "ASPP", { size: 17, color: S.violet }),
  box(335, 15, 140, 38, "1x1", { bg: C.violet, size: 15 }),
  box(335, 68, 140, 38, "간격 6", { bg: C.violet, size: 15 }),
  box(335, 121, 140, 38, "간격 12", { bg: C.violet, size: 15 }),
  box(335, 174, 140, 38, "간격 18", { bg: C.violet, size: 15 }),
  box(335, 227, 140, 38, "영상 평균", { bg: C.violet, size: 15 }),
  link(492, 140, 528, 140),
  box(530, 110, 100, 60, "합치기", { bg: C.violet, size: 16 }),
  link(632, 140, 668, 140),
  box(670, 100, 150, 80, "디코더\n4배씩 키우기", { bg: C.green, size: 16 }),
  arrow(210, 182, [[0, 140], [535, 140], [535, 0]], { color: MUTED }),
  text(330, 300, "앞쪽 세밀한 특징", { size: 15, color: MUTED }),
  link(822, 140, 858, 140),
  box(860, 110, 110, 60, "칠한 결과", { bg: C.green, size: 16 }),
  text(320, 350, "쓴 모델은 이 자리가 DPC", { size: 15, color: S.violet }),
];
