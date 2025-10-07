import type { ShowerElement } from "@/types";

export type RodElement = ShowerElement & {
  position: [number, number, number];
  rotation: number;
  bracketWidth: number;
  bracketHeight: number;
  bracketDepth: number;
  offsetFromTop: number; // Отступ от верха двери
  rodGap: number;
  brackets: Array<{
    position: [number, number, number];
    rotation: number;
  }>;
};
