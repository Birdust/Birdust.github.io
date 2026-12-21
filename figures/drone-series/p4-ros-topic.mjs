// ROS: 프로그램(노드)이 이름 붙은 채널(토픽)에 메시지를 올리고 필요한 프로그램이 골라 받는다. rosbag은 채널을 파일에 받아 적는다
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const topics = ["왼쪽 영상", "오른쪽 영상", "깊이 영상", "IMU"];
const els = [];
els.push(box(0, 110, 150, 70, "ZED 카메라 노드", { bg: C.gray, size: 16 }));
topics.forEach((t, i) => {
  const y = 20 + i * 70;
  els.push(link(154, 145, 250, y + 22));
  els.push(box(254, y, 170, 44, t, { bg: i === 3 ? C.green : C.blue, size: 16 }));
});
els.push(text(290, -18, "토픽", { size: 17, color: MUTED }));
// 받는 쪽
els.push(link(428, 42, 560, 70));
els.push(box(564, 50, 170, 56, "착륙 판단 노드", { bg: C.yellow, size: 16 }));
topics.forEach((_, i) => els.push(link(428, 42 + i * 70, 560, 230, { color: S.violet, sw: 1 })));
els.push(box(564, 205, 170, 56, "rosbag 녹화", { bg: C.violet, size: 16 }));
els.push(link(738, 233, 800, 233));
els.push(box(804, 210, 110, 46, "파일", { bg: C.white, size: 16 }));
export default els;
