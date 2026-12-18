// Merges content/software/<slug>.json into src/data/software.json (extended software case-study detail).
// Usage: node scripts/build-software-data.mjs
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const dir = "content/software";
const out = {};
for (const f of readdirSync(dir).filter((f) => f.endsWith(".json")).sort()) {
  const d = JSON.parse(readFileSync(`${dir}/${f}`, "utf8"));
  out[d.slug] = d;
}
writeFileSync("src/data/software.json", JSON.stringify(out, null, 1) + "\n");
console.log(`software.json: ${Object.keys(out).length} case studies`);
