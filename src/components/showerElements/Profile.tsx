// components/Profile.tsx
import { Box } from "@react-three/drei";
import { useRef } from "react";
import type { ProfileElementProps } from "@/types";
import { Mesh } from "three";

export const Profile = ({
  element,
  position,
  rotation,
  onSelect,
  selected,
}: ProfileElementProps) => {
  const meshRef = useRef<Mesh>(null!);

  const profileMaterial = {
    color: selected ? "#2CF" : "#FFF",
    metalness: 0.7,
    roughness: 0.2,
  };

  const profileDimensions: [number, number, number] = [
    element.width,
    element.height,
    element.depth,
  ];

  return (
    <group position={position} rotation={rotation}>
      <Box
        ref={meshRef}
        args={profileDimensions}
        onClick={() => onSelect(element.id)}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color={profileMaterial.color}
          metalness={profileMaterial.metalness}
          roughness={profileMaterial.roughness}
        />
      </Box>
    </group>
  );
};
