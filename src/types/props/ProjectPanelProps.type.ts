import type { ElementTypeKeys, ShowerElement } from "@/types";
import type { Dispatch, SetStateAction } from "react";

export type ProjectPanelProps = {
  allElements: ShowerElement[];
  selectedElement?: ShowerElement;
  selectedElementId: number;
  setSelectedElementId: Dispatch<SetStateAction<number>>;
  addElement: (type: ElementTypeKeys) => void;
  removeElement: (elementId: number) => void;
  convertToDoor: (elementId: number) => void;
  makeItSlide: (elementId: number) => void;
  convertToGlass: (elementId: number) => void;
  updateElementSize: (
    elementId: number,
    property: keyof Pick<ShowerElement, "width" | "height" | "depth">,
    value: string,
  ) => void;
  updateElementAngle: (elementId: number, angle: string) => void;
  openNaNoor: (elementId: number) => void;
  showProfiles: {
    top: boolean;
    bottom: boolean;
    left: boolean;
    right: boolean;
  };
  showCornerMounts: boolean;
  toggleProfile: (side: "top" | "bottom" | "left" | "right") => void;
  toggleCornerMounts: () => void;
};
