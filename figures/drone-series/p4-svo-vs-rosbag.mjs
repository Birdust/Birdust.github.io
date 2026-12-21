// rosbag은 계산된 깊이와 포인트 클라우드까지 그대로 담고 SVO는 원본 두 영상과 센서 값만 압축해 담는다. 깊이는 재생할 때 계산
import { box, text, link, C, S, MUTED } from "../lib.mjs";

export default [
  text(0, 0, "rosbag", { size: 20, color: S.violet }),
  box(0, 34, 120, 40, "왼쪽 영상", { bg: C.blue, size: 15 }),
  box(126, 34, 120, 40, "오른쪽 영상", { bg: C.blue, size: 15 }),
  box(252, 34, 70, 40, "IMU", { bg: C.green, size: 15 }),
  box(328, 34, 110, 40, "깊이", { bg: C.orange, size: 15 }),
  box(444, 34, 150, 40, "포인트 클라우드", { bg: C.orange, size: 15 }),
  text(610, 44, "압축 없음", { size: 15, color: S.red }),

  text(0, 120, "SVO", { size: 20, color: S.blue }),
  box(0, 154, 120, 40, "왼쪽 원본", { bg: C.blue, size: 15 }),
  box(126, 154, 120, 40, "오른쪽 원본", { bg: C.blue, size: 15 }),
  box(252, 154, 70, 40, "IMU", { bg: C.green, size: 15 }),
  box(328, 154, 266, 40, "저장 안 함", { bg: C.gray, dash: true, color: MUTED, size: 15 }),
  text(610, 164, "H.264 약 1%", { size: 15, color: S.green }),

  link(170, 200, 170, 250, { color: S.blue }),
  box(80, 254, 180, 44, "재생할 때", { bg: C.white, size: 15 }),
  link(264, 276, 340, 276, { color: S.blue }),
  box(344, 254, 250, 44, "깊이 다시 계산", { bg: C.orange, size: 15 }),
];
