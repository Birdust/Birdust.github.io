// latest는 컨테이너를 다시 만들면 바뀌고 커밋 번호 태그는 그대로다 (1편 2절)
import { kit, box, text, link, C, S, MUTED, INK } from "../deploy-scene.mjs";
const { els, put, mid, panel, cross, check, server, person, tag } = kit();
[["latest", "A", "B", "red"], ["sha-a1b2c3d", "A", "A", "green"]].forEach(([t, a, b, tone], i) => {
  const y = i * 172;
  panel(0, y, 860, 156, t, tone);
  server(170, y + 44, "이미지 " + a);
  mid(230, y + 16, "배포한 날", 16, MUTED);
  put(link(305, y + 86, 520, y + 86, { sw: 3 }));
  mid(410, y + 56, "다시 만들기", 18);
  server(535, y + 44, "이미지 " + b, b === "A" ? "blue" : "orange");
  mid(595, y + 16, "다음 날", 16, MUTED);
  if (i) check(710, y + 88); else cross(710, y + 88);
  put(text(738, y + 76, i ? "그대로" : "바뀜", { size: 20, color: S[tone] }));
});
export default els;
