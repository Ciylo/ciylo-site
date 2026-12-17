// Offline renderer: bundles entry.ts with esbuild, opens it in headless Chrome
// (WebGL on the Mac GPU), screenshots each board view and writes WebP via sharp.
// Usage: node scripts/hw-render/render.mjs <jobs.json>
//   jobs.json = [{ out: "public/images/work/<slug>/cover.webp", spec, style, view, w, h }]
import { build } from "esbuild";
import puppeteer from "puppeteer-core";
import sharp from "sharp";
import { readFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const jobs = JSON.parse(readFileSync(process.argv[2], "utf8"));
const only = process.argv[3];
const { outputFiles } = await build({ entryPoints: [new URL("./entry.ts", import.meta.url).pathname], bundle: true, write: false, format: "iife", target: "es2022" });
const js = outputFiles[0].text;
const browser = await puppeteer.launch({
  executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: "new",
  args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"],
});
const page = await browser.newPage();
page.on("console", (m) => m.type() === "error" && console.log("console:", m.text()));
for (const j of jobs) {
  if (only && !j.out.includes(only)) continue;
  await page.setViewport({ width: j.w, height: j.h, deviceScaleFactor: 2 });
  await page.setContent(`<!doctype html><html><body style="margin:0;overflow:hidden"><canvas id="c"></canvas><script>window.__job=${JSON.stringify(j)}</script><script>${js}</script></body></html>`);
  await page.waitForFunction("window.__done || window.__err", { timeout: 60000 });
  const err = await page.evaluate("window.__err");
  if (err) { console.error(j.out, err); continue; }
  const png = await page.screenshot({ type: "png" });
  mkdirSync(dirname(j.out), { recursive: true });
  await sharp(png).resize({ width: j.w * 2 > 2400 ? 2400 : j.w * 2 }).webp({ quality: 84, effort: 5 }).toFile(j.out);
  console.log("wrote", j.out);
}
await browser.close();
