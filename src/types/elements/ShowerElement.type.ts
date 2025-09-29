import type { ElementTypeKeys } from "@/types/ElementTypeKeys.type.ts";

// Основной тип элементов душевой
export type ShowerElement = {
  id: number;
  type: ElementTypeKeys;
  width: number;
  height: number;
  depth: number;
  angle: number;
};
