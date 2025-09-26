import { ElementTypes } from "@/constants/elementTypes.ts";

export type ElementTypeKeys = (typeof ElementTypes)[keyof typeof ElementTypes];
