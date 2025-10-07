import { useRef } from "react";
import { Box } from "@react-three/drei";
import * as THREE from "three";
import type { FillerElementProps } from "@/types";
import { MetalDefaults } from "@/constants/materialDefaults.ts";

export const Filler = ({
  element,
  position,
  rotation,
  onSelect,
  selected,
}: FillerElementProps) => {
  const meshRef = useRef<THREE.Mesh>(null!);

  const metalMaterial = selected
    ? {
        ...MetalDefaults.SELECTED,
      }
    : { ...MetalDefaults.BASE };

  return (
    <Box
      ref={meshRef}
      position={position}
      rotation={rotation}
      args={[element.width, element.height, element.depth]}
      onClick={() => onSelect(element.id)}
    >
      <meshPhysicalMaterial {...metalMaterial} />
    </Box>
  );
};
