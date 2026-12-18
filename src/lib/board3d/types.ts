export type PartType =
  | "mcu" | "module" | "chip" | "soic" | "usb-c" | "usb-micro" | "terminal" | "jst" | "header"
  | "antenna" | "sma" | "battery" | "coin-cell" | "relay" | "inductor" | "electrolytic" | "crystal"
  | "led" | "rgb-led" | "oled" | "lcd" | "button" | "switch" | "sensor" | "motor" | "coil" | "buzzer"
  | "mosfet" | "fuse" | "transformer" | "sim" | "gps" | "camera" | "speaker" | "mic";

export type BoardSpec = {
  shape: "rect" | "rounded" | "round" | "strip" | "pill";
  w: number;
  h: number;
  parts: { type: PartType; label?: string; count?: number }[];
  seed?: string;
};

/** Per-project look. Every project gets its own mask colour and stage so no two match. */
export type BoardStyle = {
  mask: string;
  trace: string;
  silk: string;
  pad: string;
  edge?: string;
  glow?: string;
  relay?: string;
  terminal?: string;
  connector?: string;
  battery?: string;
  elcap?: string;
  moduleBoard?: string;
  silkText?: string;
  revText?: string;
  screenText?: string;
  screenSub?: string;
  /** Enclosure plastic colour */
  shell?: string;
  /** Stage background: two gradient stops */
  bg: [string, string];
  /** Rim light colour */
  rim: string;
};
