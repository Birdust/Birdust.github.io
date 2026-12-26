// 커밋은 페이지 캐시까지만 가도 끝났다고 돌아온다. 프로세스 사망에는 남지만 전원이 나가면 사라지고 fsync로 디스크까지 내려야 남는다
import { box, text, link, C, S, MUTED } from "../lib.mjs";

export default [
  box(0, 20, 160, 60, "커밋", { bg: C.white }),
  link(164, 50, 236, 50),
  box(240, 10, 220, 80, "페이지 캐시", { bg: C.yellow }),
  text(250, 96, "메모리", { size: 16, color: MUTED }),
  link(464, 50, 566, 50, { color: S.green, sw: 3 }),
  text(486, 20, "fsync", { size: 18, color: S.green }),
  box(570, 10, 200, 80, "디스크", { bg: C.green }),

  text(240, 140, "프로세스 사망", { size: 16 }), text(420, 140, "남음", { size: 16, color: S.green }),
  text(240, 170, "전원 차단", { size: 16 }), text(420, 170, "사라짐", { size: 16, color: S.red }),
  text(570, 140, "프로세스 사망", { size: 16 }), text(720, 140, "남음", { size: 16, color: S.green }),
  text(570, 170, "전원 차단", { size: 16 }), text(720, 170, "남음", { size: 16, color: S.green }),
  text(240, 214, "synchronous NORMAL", { size: 16, color: S.orange }),
  text(570, 214, "synchronous FULL", { size: 16, color: S.green }),
];
