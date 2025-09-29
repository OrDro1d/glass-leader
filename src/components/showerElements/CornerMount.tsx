import { useRef } from "react";
import type { BaseElementProps } from "@/types";
import { Mesh } from "three";
import { Box } from "@react-three/drei";

export const CornerMount = ({
  element,
  position,
  rotation,
  onSelect,
  selected,
}: BaseElementProps) => {
  const meshRef = useRef<Mesh>(null!);

  const cornerMountMaterial = {
    color: selected ? "#2CF" : "#FFF",
    metalness: 0.7,
    roughness: 0.2,
  };

  return (
    <Box
      ref={meshRef}
      key={element.id}
      position={position}
      rotation={rotation}
      onClick={() => onSelect(element.id)}
    >
      <boxGeometry args={[element.width, element.height, element.depth]} />
      <meshStandardMaterial
        color={cornerMountMaterial.color}
        metalness={cornerMountMaterial.metalness}
        roughness={cornerMountMaterial.roughness}
      />
    </Box>
  );
};
