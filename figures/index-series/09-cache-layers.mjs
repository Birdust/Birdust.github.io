// 페이지를 찾는 순서. PostgreSQL 은 shared_buffers 에 없으면 read 로 센다. OS 캐시에서 와도 read 다
import { box, text, link, C, S, MUTED } from "../lib.mjs";

export default [
  box(0, 0, 150, 60, "쿼리", { bg: C.gray }),
  box(250, 0, 260, 60, "shared_buffers", { bg: C.blue }),
  box(250, 130, 260, 60, "OS 페이지 캐시", { bg: C.yellow }),
  box(250, 260, 260, 60, "디스크", { bg: C.gray }),
  link(154, 30, 246, 30),
  link(380, 64, 380, 126), link(380, 194, 380, 256),
  text(550, 15, "hit", { size: 24, color: S.blue }),
  text(550, 145, "read", { size: 24, color: S.orange }),
  text(550, 275, "read", { size: 24, color: S.orange }),
];
