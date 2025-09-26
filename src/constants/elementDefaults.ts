import { ElementTypes } from "@/constants/elementTypes.ts";
import type { ShowerElement } from "@/types";

export const DoorDefaults: ShowerElement = {
  id: 1,
  type: ElementTypes.DOOR,
  width: 0.65,
  height: 1.85,
  depth: 0.015,
  angle: 0,
};

export const GlassDefaults: ShowerElement = {
  id: 1,
  type: ElementTypes.GLASS,
  width: 0.6,
  height: 1.9,
  depth: 0.015,
  angle: 0,
};
export const FillerDefaults: ShowerElement = {
  id: 1,
  type: ElementTypes.FILLER,
  width: 0.025,
  height: 1.9,
  depth: 0.025,
  angle: 0,
};

export const ProfileDefaults: ShowerElement = {
  id: 1,
  type: ElementTypes.PROFILE,
  width: 0.5, // Толщина профиля
  height: 2, // Высота профиля
  depth: 0.03, // Глубина профиля
  angle: 0,
  side: "left",
};
