import { ElementTypes } from "@/constants/elementTypes.ts";
import type { ShowerElement } from "@/types";
import type { ProfileElement } from "@/types/elements/ProfileElement.type.ts";
import type { CornerMountElement } from "@/types/elements/CornerMountElement.type.ts";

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

export const CornerMountDefaults: CornerMountElement = {
  id: 0,
  type: ElementTypes.CORNER_MOUNT,
  width: 0.06, // габарит крепления по X
  height: 0.1, // габарит по Y
  depth: 0.02, // толщина половинки на одну сторону стекла по Z
  angle: 0,
  position: [0, 0, 0],
  rotation: 0, // yaw (number)
};

export const ProfileDefaults: Record<string, ProfileElement> = {
  LEFT: {
    id: 1,
    type: ElementTypes.PROFILE,
    width: 0.05, // Толщина профиля
    height: 0.05, // Высота профиля
    depth: 0.03, // Глубина профиля
    angle: 0,
    side: "left",
    rotation: 0,
    position: [0, 0, 0],
  },
  TOP: {
    id: 1,
    type: ElementTypes.PROFILE,
    width: FillerDefaults.width, // Толщина профиля
    height: 0.05, // Высота профиля
    depth: 0.03, // Глубина профиля
    angle: 0,
    side: "top",
    rotation: 0,
    position: [0, 0, 0],
  },
  RIGHT: {
    id: 1,
    type: ElementTypes.PROFILE,
    width: 0.05, // Толщина профиля
    height: 0.05, // Высота профиля
    depth: 0.03, // Глубина профиля
    angle: 0,
    side: "right",
    rotation: 0,
    position: [0, 0, 0],
  },
  BOTTOM: {
    id: 1,
    type: ElementTypes.PROFILE,
    width: FillerDefaults.width, // Толщина профиля
    height: 0.05, // Высота профиля
    depth: 0.03, // Глубина профиля
    angle: 0,
    side: "bottom",
    rotation: 0,
    position: [0, 0, 0],
  },
};
