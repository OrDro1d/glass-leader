import { useRef } from "react";
import type { BaseElementProps } from "@/types";
import { Mesh } from "three";
import { Box } from "@react-three/drei";
import { MetalDefaults } from "@/constants/materialDefaults.ts";

export const CornerMount = ({
  element,
  position,
  rotation,
  onSelect,
  selected,
}: BaseElementProps) => {
  const meshRef = useRef<Mesh>(null!);

  const metalMaterial = selected
    ? {
        ...MetalDefaults.SELECTED,
      }
    : { ...MetalDefaults.BASE };

  return (
    <Box ref={meshRef} key={element.id} position={position} rotation={rotation}>
      <boxGeometry args={[element.width, element.height, element.depth]} />
      <meshPhysicalMaterial {...metalMaterial} />
    </Box>
  );
};
