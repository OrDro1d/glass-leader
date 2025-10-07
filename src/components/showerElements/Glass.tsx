import { useRef } from "react";
import { Box } from "@react-three/drei";
import * as THREE from "three";
import type { BaseElementProps } from "@/types";
import { GlassDefaults } from "@/constants/materialDefaults.ts";

export const Glass = ({
  element,
  position,
  rotation,
  onSelect,
  selected,
}: BaseElementProps) => {
  const meshRef = useRef<THREE.Mesh>(null!);

  const glassMaterial = selected
    ? {
        ...GlassDefaults.SELECTED,
      }
    : { ...GlassDefaults.BASE };

  return (
    <Box
      ref={meshRef}
      position={position}
      rotation={rotation}
      castShadow={false} // Здесь указывать свойства теней
      receiveShadow={false} // для mesh, а не в material
      args={[element.width, element.height, element.depth]}
      onClick={() => onSelect(element.id)}
    >
      <meshPhysicalMaterial {...glassMaterial} />
    </Box>
  );
};
