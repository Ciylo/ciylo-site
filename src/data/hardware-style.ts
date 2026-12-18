import type { BoardStyle } from "@/lib/board3d/types";

/**
 * Visual identity per hardware project: soldermask, silkscreen, stage and rim
 * light. Every project is deliberately different, and none use the stock green
 * soldermask seen in the original photos, so the site never repeats the
 * LinkedIn posts. The same colours drive the 3D covers, the live viewer and
 * the recoloured photos (scripts/hw-render/treat_images.py reads `mask`/`bg`).
 */
const s = (
  mask: string,
  bg: [string, string],
  rim: string,
  o: Partial<BoardStyle> = {},
): BoardStyle => ({
  mask,
  bg,
  rim,
  trace: o.trace ?? "rgba(255,255,255,0.35)",
  silk: o.silk ?? "#f3f1ea",
  pad: o.pad ?? "#d6ad55",
  glow: o.glow ?? rim,
  ...o,
});

export const hwStyle: Record<string, BoardStyle> = {
  P01: s("#8e1b1b", ["#3a1d17", "#0f0b0a"], "#ffb347", { trace: "#c0463b", screenText: "ALARM OK" }),
  P02: s("#1b1b1e", ["#e9e6df", "#b8b1a3"], "#00c9a7", { trace: "#2e2e34", relay: "#e9e7e1", terminal: "#e9e7e1" }),
  P03: s("#12264f", ["#1d2c4f", "#080b14"], "#7fb2ff", { trace: "#2c4c8a" }),
  P04: s("#3d2470", ["#2a2148", "#0c0a14"], "#ff8a3d", { trace: "#5d43a0", terminal: "#ff8a3d" }),
  P05: s("#151517", ["#26131f", "#09080a"], "#ff4fa3", { trace: "#2a2a30", silk: "#ff9cc9", glow: "#ff4fa3" }),
  P06: s("#c9a227", ["#f1ead6", "#c8b98d"], "#3b2c00", { trace: "#dcbc4d", silk: "#1b1607", pad: "#e0e0e6", screenText: "TAWAF 3/7", screenSub: "SA'I ● 12:41" }),
  P07: s("#1f4fa0", ["#e7eef9", "#a9bad6"], "#ff6b3d", { trace: "#3a6cc0", relay: "#f3f1ea", terminal: "#ff6b3d" }),
  P08: s("#0e3b5c", ["#0f2a3a", "#05090d"], "#ffd166", { trace: "#1d5f8c", terminal: "#ffd166", elcap: "#111" }),
  P09: s("#b0306a", ["#f6e4ec", "#cf9db4"], "#2b0f1d", { trace: "#c95388", silk: "#fff5fa" }),
  P10: s("#2b2f36", ["#e9edf1", "#aeb7c1"], "#00b8ff", { trace: "#444a55", glow: "#00b8ff" }),
  P11: s("#4b5a1e", ["#22281a", "#0a0c07"], "#d7ff5a", { trace: "#6d8230", glow: "#d7ff5a" }),
  P13: s("#6e5a2e", ["#ece3d1", "#b9a57d"], "#ff7a1a", { trace: "#8f7843", terminal: "#ff7a1a" }),
  P14: s("#f2f0ea", ["#232a36", "#0a0d12"], "#6ea8ff", { trace: "#dedad0", silk: "#2a3550", pad: "#c9ccd2", glow: "#6ea8ff" }),
  D01: s("#0f4d4a", ["#0d2b2a", "#050b0b"], "#ffcf6e", { trace: "#1c7570" }),
  D02: s("#1b3a8c", ["#f4f1ea", "#c9c1b0"], "#1b3a8c", { trace: "#3557b3" }),
  D03: s("#5a1426", ["#2b1419", "#0b0607"], "#ff9a5c", { trace: "#7d2a3e", battery: "#e9b97a" }),
  D04: s("#2a78b8", ["#e3f1fb", "#9cc3e0"], "#ff5f6d", { trace: "#4f97d1", glow: "#ff5f6d" }),
  D05: s("#1e4d2b", ["#1b2a20", "#070b08"], "#9ef0ff", { trace: "#2f6f40" }),
  D06: s("#5a2a9a", ["#1c1330", "#08060d"], "#ff3df2", { trace: "#7a48c0", glow: "#3dfcff" }),
  D07: s("#c2561a", ["#2a2420", "#0c0a09"], "#ffd23d", { trace: "#d8793d", silk: "#1d120b", terminal: "#1d1d1f", relay: "#1d1d1f" }),
  D08: s("#3b4656", ["#e8ecf1", "#a7b1bf"], "#ff9f1c", { trace: "#566376" }),
  D09: s("#a3122f", ["#141414", "#000000"], "#ffffff", { trace: "#c3354f", glow: "#ffffff" }),
  D10: s("#2b2a6b", ["#efeefa", "#b3b1dc"], "#00c9a7", { trace: "#4a48a3" }),
  D11: s("#5f7d12", ["#1e2412", "#080a05"], "#5ad1ff", { trace: "#7d9e2a", battery: "#3a3f45" }),
  D12: s("#7a3b4f", ["#f3e7e3", "#cfb0a8"], "#7a3b4f", { trace: "#9b5a6f", glow: "#ff6bd6" }),
  D13: s("#363b2e", ["#f0eee6", "#bdb8a6"], "#e63946", { trace: "#555c48", terminal: "#e63946" }),
  D14: s("#5a3416", ["#21170f", "#090604"], "#7cf2b0", { trace: "#7c4d27", glow: "#7cf2b0" }),
  D15: s("#127a8a", ["#e3f4f5", "#93c7cc"], "#ff7a59", { trace: "#2c99a9" }),
};

/** Enclosure plastic per product (industrial-design palette: no two alike). */
const shells: Record<string, string> = {
  P01: "#d9d4cb", // warm grey, wall-mount safety box
  P02: "#f2f0eb", // hotel white
  P03: "#2b3444", // luggage slate
  P04: "#cfd8d3", // pale sage, appliance
  P05: "#1d1c21", // black wristband pod
  P06: "#e9e1cf", // ivory
  P07: "#3a3f47", // vending graphite
  P08: "#7d8a7a", // outdoor olive grey
  P09: "#f1e6ea", // food-safe white with pink cast
  P10: "#24262b", // eyewear black
  P11: "#c7cdb0", // sole rubber sage
  P13: "#a79a7c", // field sand, UV-stable ASA
  P14: "#ecebe6", // band white
  D01: "#c4b49a", // pendant champagne
  D02: "#e7e9ee", // pharmacy white-blue
  D03: "#3b2a2e", // rugged oxblood-black
  D04: "#f4d9c9", // soft peach, child-safe
  D05: "#2f3a33", // tracker dark green-grey
  D06: "#ded7f0", // lavender diffuser
  D07: "#f08a24", // safety orange
  D08: "#d6dbe2", // charger silver-grey
  D09: "#ffd400", // robot yellow
  D10: "#e8e7f2", // smart-home white
  D11: "#2a3138", // drone carbon grey
  D12: "#8c6e74", // speaker mauve fabric tone
  D13: "#d9d6c9", // desk beige
  D14: "#355e4a", // logistics green
  D15: "#e9f0f0", // retail white-teal
};
for (const [k, v] of Object.entries(shells)) if (hwStyle[k]) hwStyle[k].shell = v;

/** Whether the stage behind a project's visuals is dark (drives text colour on covers). */
export const isDarkStage = (code: string) => {
  const hex = hwStyle[code]?.bg[0] ?? "#000000";
  const n = parseInt(hex.slice(1), 16);
  const l = 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255);
  return l < 128;
};
