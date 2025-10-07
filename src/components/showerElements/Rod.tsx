import { Box, Cylinder } from "@react-three/drei";
import type { RodElement } from "@/types/elements/RodElement.type";
import { RodDefaults } from "@/constants/elementDefaults";
import { MetalDefaults } from "@/constants/materialDefaults.ts";

interface RodProps {
  element: RodElement;
}

export const Rod = ({ element }: RodProps) => {
  const metalMaterial = MetalDefaults.BASE;

  return (
    <group>
      {/* Основная направляющая штанга */}
      <Box
        position={element.position}
        rotation={[0, element.rotation, 0]}
        args={[element.width, element.height, element.depth]}
        castShadow
      >
        <meshStandardMaterial {...metalMaterial} />
      </Box>

      {/* Кронштейны для крепления штанги */}
      {element.brackets.map((bracket, index) => {
        // Смещение центра цилиндра от штанги (половина длины кронштейна)
        const bracketOffset = RodDefaults.bracketDepth / 2;

        // Вычисляем смещение по глобальным осям с учетом поворота
        const yaw = bracket.rotation;
        const offsetX = Math.sin(yaw) * bracketOffset;
        const offsetZ = Math.cos(yaw) * bracketOffset;

        return (
          <group key={`bracket-${element.id}-${index}`}>
            {/* Цилиндрическое крепление */}
            <Cylinder
              position={[
                bracket.position[0] + offsetX,
                bracket.position[1],
                bracket.position[2] + offsetZ,
              ]}
              rotation={[Math.PI / 2, 0, bracket.rotation]}
              args={[
                RodDefaults.bracketWidth / 2, // radiusTop
                RodDefaults.bracketWidth / 2, // radiusBottom
                RodDefaults.bracketDepth, // height (длина цилиндра)
                16, // radialSegments (гладкость)
              ]}
              castShadow
            >
              <meshStandardMaterial {...metalMaterial} />
            </Cylinder>
          </group>
        );
      })}
    </group>
  );
};
