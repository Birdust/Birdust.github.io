// 672 x 376 / 15fps / 압축 없음으로 계산한 초당 들어오는 양과 micro SD 쓰기 속도 30MB/s. 큐 256MB가 차는 시간
// 값은 원본 계산: 전부 281MB/s 1.0초 / 영상 3개 + IMU 34MB/s 62초 / + 포인트 클라우드 95MB/s 4.0초
import { box, text, link, C, S, MUTED } from "../lib.mjs";

const B = 330, K = 1.0; // 1MB/s = 1px
const bar = (x, v, name, t, bg) => [
  box(x, B - v * K, 110, v * K, "", { bg, rough: 0 }),
  text(x + 18, B - v * K - 28, `${v}MB/s`, { size: 16 }),
  text(x + 5, B + 10, name, { size: 15 }),
  text(x + 10, B + 36, `256MB까지 ${t}`, { size: 14, color: S.red }),
];
export default [
  ...bar(0, 281, "전부 녹화", "1.0초", C.red),
  ...bar(200, 34, "영상 3개 + IMU", "62초", C.green),
  ...bar(400, 95, "+ 포인트 클라우드", "4.0초", C.orange),
  link(-20, B - 30, 560, B - 30, { line: true, dash: true, color: S.blue }),
  text(565, B - 42, "쓰기 30MB/s", { size: 15, color: S.blue }),
  link(-20, B, 560, B, { line: true, color: MUTED }),
];
