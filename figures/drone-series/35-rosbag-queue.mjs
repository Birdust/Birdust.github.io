// rosbag record 는 모든 토픽을 큐 하나에 쌓고 넘치면 가장 오래된 메시지부터 버린다
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const topics = ["컬러 영상 6개", "흑백 영상 6개", "깊이 신뢰도 시차", "포인트 클라우드", "IMU"];
const els = topics.map((t, i) => box(0, i * 52, 170, 40, t, { bg: i === 4 ? C.green : C.blue, size: 15 }));
topics.forEach((_, i) => els.push(link(174, i * 52 + 20, 250, 120)));
export default [
  ...els,
  box(260, 80, 200, 80, "큐 하나 256MB", { bg: C.yellow, size: 18 }),
  link(464, 120, 560, 120),
  box(570, 92, 170, 56, "micro SD", { bg: C.gray, size: 18 }),
  text(470, 82, "약 30MB/s", { size: 15, color: MUTED }),
  link(300, 164, 300, 230, { color: S.red }),
  text(250, 240, "넘치면 오래된 것부터 버림", { size: 16, color: S.red }),
];
