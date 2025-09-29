import type { ShowerElement } from "@/types";

export type ProfileElement = {
  position: [number, number, number];
  rotation: number;
  side: "top" | "bottom" | "left" | "right";
} & ShowerElement;
