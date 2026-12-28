// 카나리는 요청 일부만 신버전으로 보낸다. 사용자 기준으로 나누면 한 사람은 한 버전만 본다
import { box, text, link, C, S, MUTED } from "../lib.mjs";

export default [
  box(0, 60, 120, 60, "nginx", { bg: C.gray }),
  box(260, 0, 160, 60, "v1 90%", { bg: C.blue }),
  box(260, 120, 160, 60, "v2 10%", { bg: C.green }),
  link(124, 80, 256, 30, { sw: 4 }),
  link(124, 100, 256, 150),
  text(460, 20, "오류율 / 지연을 지켜봄", { size: 18, color: MUTED }),
  text(460, 140, "괜찮으면 비율을 올림", { size: 18, color: S.green }),
  text(0, 200, "사용자 번호로 나누면 한 사람은 늘 같은 쪽", { size: 18, color: S.blue }),
];
