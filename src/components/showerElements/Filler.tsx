import { useRef } from "react";
import { Box } from "@react-three/drei";
import * as THREE from "three";
import type { FillerElementProps } from "@/types";

export const Filler = ({
  element,
  position,
  rotation,
  onSelect,
  selected,
}: FillerElementProps) => {
  const meshRef = useRef<THREE.Mesh>(null!);

  const material = {
    color: selected ? "#2CF" : "#FFF",
    transparent: false,
    opacity: 1,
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
        metalness={0.5}
        roughness={0.2}
      />
    </Box>
  );
};
