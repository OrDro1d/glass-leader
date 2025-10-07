// components/Profile.tsx
import { Box } from "@react-three/drei";
import { useRef } from "react";
import type { ProfileElementProps } from "@/types";
import { Mesh } from "three";
import { MetalDefaults } from "@/constants/materialDefaults.ts";

export const Profile = ({
  element,
  position,
  rotation,
  onSelect,
  selected,
}: ProfileElementProps) => {
  const meshRef = useRef<Mesh>(null!);

  const metalMaterial = selected
    ? {
        ...MetalDefaults.SELECTED,
      }
    : { ...MetalDefaults.BASE };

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
        <meshPhysicalMaterial {...metalMaterial} />
      </Box>
    </group>
  );
};
