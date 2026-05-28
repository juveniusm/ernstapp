// Spoiled gradient-echo (SPGR / FLASH) signal model.
// All times in milliseconds; angle in radians except where noted.

export const ernstAngleDeg = (tr: number, t1: number): number => {
  const e1 = Math.exp(-tr / t1);
  return (Math.acos(e1) * 180) / Math.PI;
};

export const spgrSignal = (flipDeg: number, tr: number, t1: number): number => {
  const a = (flipDeg * Math.PI) / 180;
  const e1 = Math.exp(-tr / t1);
  return (Math.sin(a) * (1 - e1)) / (1 - Math.cos(a) * e1);
};

export type Tissue = {
  id: "fat" | "muscle" | "csf";
  name: string;
  t1: number;
  color: string;
  dash: string; // SVG stroke-dasharray for chart line
};

export const DEFAULT_TISSUES: Tissue[] = [
  { id: "fat", name: "Fat", t1: 250, color: "#d4a04a", dash: "0" },
  { id: "muscle", name: "Muscle", t1: 870, color: "#c54a4a", dash: "6 4" },
  { id: "csf", name: "CSF", t1: 4000, color: "#3d6db5", dash: "2 4" },
];
