// 분할 결과가 착륙 칸 점수로 이어지는 ROS 노드 흐름
import { box, text, link, C, S, MUTED } from "../lib.mjs";

export default [
  box(0, 0, 150, 70, "ZED 2i\n왼쪽 컬러 영상", { bg: C.gray, size: 17 }),
  link(152, 35, 198, 35),
  box(200, 0, 190, 70, "DeepLab 노드\nxception71 Cityscapes", { bg: C.blue, size: 16 }),
  link(392, 35, 438, 35),
  box(440, 0, 150, 70, "색칠한 영상\n19가지 이름", { bg: C.violet, size: 17 }),
  link(592, 35, 638, 35),
  box(640, 0, 160, 70, "도로와 보도만\n안전으로", { bg: C.red, size: 17 }),
  link(802, 35, 848, 35),
  box(850, 0, 130, 70, "격자 점수", { bg: C.green, size: 18 }),
  text(200, 86, "rosbag 이나 SVO 재생", { size: 16, color: MUTED }),
  text(640, 86, "핑크로 칠해 비율 계산", { size: 16, color: MUTED }),
];
