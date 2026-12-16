// Excalidraw 그림 원본(figures/<시리즈>/<이름>.mjs)을 SVG와 .excalidraw 파일로 내보낸다.
//
// 사용 (저장소 루트에서):
//   npm --prefix tools/excalidraw install          # 처음 한 번
//   node tools/excalidraw/export.mjs figures/index-series/02-btree.mjs [다른 그림 ...]
//
// 결과:
//   static/images/<시리즈>/<이름>.svg     블로그에 쓰는 그림 (글꼴이 들어가 있어 어디서나 같게 보인다)
//   figures/<시리즈>/<이름>.excalidraw   excalidraw.com 에 끌어다 놓고 손으로 고칠 수 있는 파일
//
// 시스템 크롬(/usr/bin/google-chrome)과 인터넷(esm.sh, unpkg)이 필요하다.
import puppeteer from "puppeteer-core";
import { writeFileSync, mkdirSync } from "node:fs";
import { resolve, relative, dirname, basename, join } from "node:path";
import { pathToFileURL } from "node:url";

const ROOT = resolve(dirname(new URL(import.meta.url).pathname), "../..");
const EXCALIDRAW = "https://esm.sh/@excalidraw/excalidraw@0.18.1?deps=react@18.3.1,react-dom@18.3.1";
const ASSETS = "https://unpkg.com/@excalidraw/excalidraw@0.18.1/dist/prod/";

const files = process.argv.slice(2);
if (!files.length) {
  console.error("사용: node tools/excalidraw/export.mjs figures/<시리즈>/<이름>.mjs ...");
  process.exit(2);
}

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME || "/usr/bin/google-chrome",
  headless: true,
  args: ["--no-sandbox"],
});
const page = await browser.newPage();
page.on("console", (m) => { if (m.type() === "error") console.error("[page]", m.text()); });
await page.goto("https://esm.sh/", { waitUntil: "domcontentloaded" });

for (const f of files) {
  const abs = resolve(f);
  const rel = relative(join(ROOT, "figures"), abs);          // index-series/02-btree.mjs
  const series = dirname(rel);
  const name = basename(rel, ".mjs");
  const skeleton = (await import(pathToFileURL(abs).href + "?t=" + Date.now())).default;

  const out = await page.evaluate(async (skeleton, lib, assets) => {
    window.EXCALIDRAW_ASSET_PATH = assets;
    const m = await import(lib);
    const elements = m.convertToExcalidrawElements(skeleton, { regenerateIds: false });
    const appState = { exportBackground: true, viewBackgroundColor: "#ffffff", exportWithDarkMode: false };
    const svg = await m.exportToSvg({ elements, appState, files: null, exportPadding: 16 });
    return { svg: svg.outerHTML, json: m.serializeAsJSON(elements, appState, {}, "local") };
  }, skeleton, EXCALIDRAW, ASSETS);

  const svgPath = join(ROOT, "static/images", series, name + ".svg");
  const jsonPath = join(ROOT, "figures", series, name + ".excalidraw");
  mkdirSync(dirname(svgPath), { recursive: true });
  writeFileSync(svgPath, out.svg);
  writeFileSync(jsonPath, out.json);
  console.log(`ok ${relative(ROOT, svgPath)} (${(out.svg.length / 1024).toFixed(0)}KB)`);
}
await browser.close();
