import { ElementSelector } from "@components/ElementSelector.tsx";
import { Canvas } from "@react-three/fiber";
import type { ElementPosition, ShowerElement } from "@/types";
import type { Dispatch, SetStateAction } from "react";
import type { ProfileElement } from "@/types/elements/ProfileElement.type.ts";
import { OrbitControls } from "@react-three/drei";
import type { CornerMountElement } from "@/types/elements/CornerMountElement.type.ts";

export const ShowerCanvas = ({
  allElements,
  profiles,
  cornerMounts,
  selectedElementId,
  setSelectedElementId,
  positions,
}: {
  allElements: ShowerElement[];
  profiles: ProfileElement[];
  cornerMounts: CornerMountElement[];
  selectedElementId: number;
  setSelectedElementId: Dispatch<SetStateAction<number>>;
  positions: ElementPosition[];
}) => {
  return (
    <Canvas
      camera={{ position: [4, 4, 6], fov: 60 }}
      className="flex-1 h-full w-full"
    >
      <ambientLight args={["white", 1]} />

      {/* Отображаем основные элементы */}
      {allElements.map((element, index) => (
        <ElementSelector
          key={element.id}
          element={element}
          position={positions[index]?.position || [0, 0, 0]}
          rotation={positions[index]?.rotation || [0, 0, 0]}
          onSelect={setSelectedElementId}
          selected={selectedElementId === element.id}
        />
      ))}

      {/* Отображаем профили */}
      {profiles.map((profile) => (
        <ElementSelector
          key={profile.id}
          element={profile}
          position={profile.position || [0, 0, 0]}
          rotation={[0, profile.rotation || 0, 0]} // преобразуем number в [x, y, z]
          onSelect={setSelectedElementId}
          selected={selectedElementId === profile.id}
        />
      ))}

      {/* Отображаем угловые крепления */}
      {cornerMounts.map((cornerMount) => (
        <ElementSelector
          key={cornerMount.id}
          element={cornerMount}
          position={cornerMount.position || [0, 0, 0]}
          rotation={[0, cornerMount.rotation || 0, 0]} // преобразуем number в [x, y, z]
          onSelect={setSelectedElementId}
          selected={selectedElementId === cornerMount.id}
        ></ElementSelector>
      ))}

      <gridHelper args={[6, 6, "#333", "#999"]}></gridHelper>

      <OrbitControls />
    </Canvas>
  );
};
