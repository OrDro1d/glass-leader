import type { ElementTypeKeys } from "@/types/ElementTypeKeys.type.ts";

export type ShowerElement = {
  id: number;
  type: ElementTypeKeys;
  width: number;
  height: number;
  depth: number;
  angle: number;
  position?: [number, number, number];
  side?: "top" | "bottom" | "left" | "right"; // Для профилей
};
