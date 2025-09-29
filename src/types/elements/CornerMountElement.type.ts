import type { ShowerElement } from "@/types";

export type CornerMountElement = {
  position: [number, number, number];
  rotation: number;
} & ShowerElement;
