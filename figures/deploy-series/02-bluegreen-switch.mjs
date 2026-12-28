// 그린을 옆에 띄우고 준비를 확인한 뒤 nginx를 돌리고 블루는 남은 요청을 끝내고 내린다 (2편 4절)
import { kit, box, text, link, C, S, MUTED, INK } from "../deploy-scene.mjs";
const { els, put, mid, panel, cross, check, server, person } = kit();
[["1 옆에 띄우기", 0], ["2 준비 확인", 1], ["3 전환", 2], ["4 기다렸다 내리기", 3]].forEach(([cap, n]) => {
  const x = (n % 2) * 440, y = Math.floor(n / 2) * 236, green = n > 1;
  panel(x, y, 420, 216, cap, green ? "green" : null);
  person(x + 34, y + 84);
  put(link(x + 58, y + 122, x + 92, y + 122, { sw: 3 }));
  put(box(x + 98, y + 92, 96, 60, "nginx", { size: 20, bg: C.violet }));
  server(x + 284, y + 28, "블루", "blue", { off: n === 3 });
  server(x + 284, y + 122, "그린", n ? "green" : "orange");
  if (!green) put(link(x + 198, y + 108, x + 278, y + 74, { color: S.blue, sw: 3 }));
  else put(link(x + 198, y + 136, x + 278, y + 162, { color: S.green, sw: 4 }));
  if (n === 0) mid(x + 226, y + 170, "켜는 중", 16, S.orange);
  if (n === 1) { mid(x + 226, y + 170, "준비됨", 16, S.green); check(x + 226, y + 154); }
  if (n === 2) { put(link(x + 198, y + 108, x + 278, y + 74, { color: MUTED, dash: true })); mid(x + 222, y + 48, "남은 요청", 15, MUTED); }
  if (n === 3) { mid(x + 232, y + 60, "모두 끝남", 15, MUTED); }
});
export default els;
