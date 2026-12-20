// 논문 목록을 실외와 실내로 나누고 드론이라서 생기는 제약을 모은 그림
import { box, text, link, C, S, MUTED } from "../lib.mjs";

export default [
  box(40, 0, 320, 54, "실외", { bg: C.blue, size: 22 }),
  box(40, 70, 320, 44, "GPS 쓸 수 있음", { bg: C.white, size: 16 }),
  box(40, 124, 320, 44, "날씨 영향 큼", { bg: C.white, size: 16 }),
  box(40, 178, 320, 60, "라이다 포인트 클라우드\n레이더 / 항공 영상 인식", { bg: C.white, size: 15 }),

  box(440, 0, 320, 54, "실내", { bg: C.orange, size: 22 }),
  box(440, 70, 320, 44, "GPS 못 씀", { bg: C.white, size: 16 }),
  box(440, 124, 320, 44, "카메라로 자기 위치 추정", { bg: C.white, size: 16 }),
  box(440, 178, 320, 60, "Visual SLAM", { bg: C.white, size: 15 }),

  link(200, 250, 360, 300), link(600, 250, 440, 300),
  box(200, 306, 400, 80, "드론 제약\n센서를 다 달 수 없음", { bg: C.red, size: 17 }),
  link(400, 392, 400, 430),
  box(200, 436, 400, 54, "실내외 함께 / 비용과 개발 시간 줄이기", { bg: C.green, size: 16, stroke: S.green }),
];
