// nginx가 클라이언트를 받아 내부 앱 blue/green으로 프록시하는 구조
import { box, text, link, arrow, C, S, MUTED } from "../lib.mjs";

export default [
  box(10, 145, 130, 60, "관제 화면", { bg: C.gray, size: 19 }),
  link(140, 175, 225, 175, { color: MUTED, sw: 2 }),

  box(230, 130, 185, 90, "nginx\n입구", { bg: C.blue, stroke: S.blue, size: 22 }),
  text(240, 235, "설정 파일", { size: 17, color: MUTED }),

  box(510, 45, 235, 265, "", { bg: C.white, stroke: MUTED, dash: true, sw: 1.5 }),
  text(530, 20, "서버 안", { size: 18, color: MUTED }),

  box(535, 85, 185, 72, "blue\n현재 버전", { bg: C.green, stroke: S.green, size: 21 }),
  box(535, 205, 185, 72, "green\n신규 버전", { bg: C.gray, stroke: MUTED, size: 21 }),

  link(415, 155, 530, 121, { color: S.green, sw: 3 }),
  link(415, 195, 530, 241, { color: MUTED, sw: 2, dash: true }),
];
