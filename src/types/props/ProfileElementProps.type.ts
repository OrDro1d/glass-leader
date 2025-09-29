import type { ProfileElement, ShowerElementProps } from "@/types";

export type ProfileElementProps = ShowerElementProps & {
  element: ProfileElement;
  side: "top" | "bottom" | "left" | "right";
};
