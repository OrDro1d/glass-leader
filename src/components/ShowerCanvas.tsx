import { ElementSelector } from "@components/ElementSelector.tsx";
import { Canvas } from "@react-three/fiber";
import type { ElementPosition, ShowerElement } from "@/types";
import type { Dispatch, SetStateAction } from "react";
import type { ProfileElement } from "@/types/elements/ProfileElement.type.ts";
import { Environment, OrbitControls } from "@react-three/drei";
import type { CornerMountElement } from "@/types/elements/CornerMountElement.type.ts";
import type { RodElement } from "@/types/elements/RodElement.type.ts";
import { Rod } from "@components/showerElements/Rod.tsx";

export const ShowerCanvas = ({
  allElements,
  profiles,
  rods,
  cornerMounts,
  selectedElementId,
  setSelectedElementId,
  positions,
}: {
  allElements: ShowerElement[];
  profiles: ProfileElement[];
  rods: RodElement[];
  cornerMounts: CornerMountElement[];
  selectedElementId: number;
  setSelectedElementId: Dispatch<SetStateAction<number>>;
  positions: ElementPosition[];
}) => {
  return (
    <Canvas
      className="flex-1 h-full w-full"
      camera={{ position: [5, 5, 5], fov: 50 }}
      shadows="soft"
    >
      // Базовое освещение сцены
      <ambientLight intensity={0.4} color="#ffffff" />
      // Основной свет сверху
      <directionalLight
        position={[3, 8, 3]}
        intensity={1.2}
        castShadow={false}
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      // Заполняющий свет с другой стороны
      <Environment preset="apartment" environmentIntensity={0.2}></Environment>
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
      {rods.map((rod) => (
        <Rod key={`rod-${rod.id}`} element={rod} />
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
