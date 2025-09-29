import type { ShowerElement } from "@/types/elements/ShowerElement.type.ts";

export type ShowerElementProps = {
  element: ShowerElement;
  position: [number, number, number];
  rotation: [number, number, number];
  onSelect: (id: number) => void;
  selected: boolean;
  isOpened?: boolean;
};
