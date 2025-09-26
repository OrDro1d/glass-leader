import type { ShowerElement } from "@/types";

export type BaseElementProps = {
  element: ShowerElement;
  position: [number, number, number];
  rotation: [number, number, number];
  onSelect: (id: number) => void;
  selected: boolean;
};
