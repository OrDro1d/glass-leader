import type { ShowerElementProps } from "@/types";

export type ProfileElementProps = ShowerElementProps & {
  side: "top" | "bottom" | "left" | "right";
};
