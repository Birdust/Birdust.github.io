// 배송 드론이 목적지에서 하는 일 세 단계: GPS로 근처까지 / 카메라로 착륙 위치 / 이륙 전 라이다
import { box, text, link, C, S, MUTED } from "../lib.mjs";

export default [
  box(0, 0, 200, 90, "1 GPS로\n목적지 근처까지", { bg: C.blue, size: 18 }),
  link(210, 45, 270, 45),
  box(280, 0, 220, 90, "2 스테레오 카메라로\n착륙 위치 찾기", { bg: C.green, size: 18 }),
  link(510, 45, 570, 45),
  box(580, 0, 120, 90, "착륙\n물건 내림", { bg: C.gray, size: 18 }),
  link(710, 45, 770, 45),
  box(780, 0, 200, 90, "3 라이다로\n이륙 전 주변 확인", { bg: C.orange, size: 18 }),

  text(0, 110, "반경 수 m 오차", { size: 16, color: MUTED }),
  text(280, 110, "착륙 담당", { size: 16, color: S.green }),
  text(780, 110, "이륙 담당", { size: 16, color: S.orange }),
];
