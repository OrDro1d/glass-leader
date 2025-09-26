import { useRef } from "react";
import { Box } from "@react-three/drei";
import * as THREE from "three";
import type { BaseElementProps } from "@/types";

export const Glass = ({
  element,
  position,
  rotation,
  onSelect,
  selected,
}: BaseElementProps) => {
  const meshRef = useRef<THREE.Mesh>(null!);

  const material = {
    color: selected ? "#2CF" : "#E3F2FD",
    transparent: true,
    opacity: 0.6,
  };

  return (
    <Box
      ref={meshRef}
      position={position}
      rotation={rotation}
      args={[element.width, element.height, element.depth]}
      onClick={() => onSelect(element.id)}
    >
      <meshStandardMaterial
        color={material.color}
        transparent={material.transparent}
        opacity={material.opacity}
      />
    </Box>
  );
};
