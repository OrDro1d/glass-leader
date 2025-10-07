import { Box } from "@react-three/drei";
import { Fragment, useRef } from "react";
import type { DoorElementProps } from "@/types";
import * as THREE from "three";
import { GlassDefaults, MetalDefaults } from "@/constants/materialDefaults.ts";

export const Door = ({
  element,
  position,
  rotation,
  onSelect,
  selected,
}: DoorElementProps) => {
  const meshRef = useRef<THREE.Mesh>(null!);

  // Вычисляем угол поворота двери
  const doorRotation = (element.angle * Math.PI) / 2; // 90 градусов при открытии

  const glassMaterial = selected
    ? {
        ...GlassDefaults.SELECTED,
      }
    : { ...GlassDefaults.BASE };

  // Цвет металлических элементов (петли, ручки, пр.)
  const metalMaterial = selected
    ? {
        ...MetalDefaults.SELECTED,
      }
    : { ...MetalDefaults.BASE };

  // Порожки
  const thresholdWidth = element.width + 0.05;
  const thresholdHeight = 0.025;
  const thresholdDepth = 0.015;

  // Простые размеры для душевой двери
  const hingeWidth = 0.15;
  const hingeHeight = 0.05;
  const hingeDepth = 0.01;

  // Длинная вертикальная ручка
  const handleWidth = 0.03;
  const handleHeight = 0.3;
  const handleDepth = 0.02;

  // Крепления ручек
  const handleBindingWidth = handleWidth;
  const handleBindingHeight = handleDepth;
  const handleBindingDepth = element.depth + 0.08 + handleDepth * 2;

  const thresholdPosition = {
    x: 0,
    y: element.height / 2 + thresholdHeight / 2,
    z: element.depth + 0.01 / 2,
  };

  // Позиция петель - это наша точка поворота
  const hingeX = -element.width / 2;
  const hingePositions = {
    x: hingeX,
    y: element.height / 2 / 1.5,
    z: element.depth / 2 + hingeDepth / 2,
  }; // Верхняя петля

  const handlePositions = {
    x: element.width / 2 - 0.05, // Немного отступ от края
    y: 0, // По центру по высоте
    z: element.depth / 2 + 0.05, // На уровне стекла
  };

  const handleBindingPositions = {
    x: handlePositions.x, // Немного отступ от края
    y: handlePositions.y + handleHeight / 2 + handleBindingHeight / 2, // По центру по высоте
    z: 0, // На уровне стекла
  };

  return (
    <group
      position={[position[0], position[1] + 0.025, position[2]]}
      rotation={rotation}
    >
      {/* НЕПОДВИЖНЫЕ ПЕТЛИ - остаются на месте при повороте */}
      {[
        hingePositions,
        { x: hingePositions.x, y: -hingePositions.y, z: hingePositions.z },
      ].map((hingePos, index) => (
        <Fragment key={`static-hinges-${index}`}>
          <Box
            position={[hingePos.x, hingePos.y, hingePos.z]}
            args={[hingeWidth, hingeHeight, hingeDepth]}
            castShadow={false}
          >
            <meshPhysicalMaterial {...metalMaterial} />
          </Box>
          <Box
            position={[hingePos.x, hingePos.y, -hingePos.z]}
            args={[hingeWidth, hingeHeight, hingeDepth]}
            castShadow={false}
          >
            <meshPhysicalMaterial {...metalMaterial} />
          </Box>
        </Fragment>
      ))}

      {/* Порожки */}
      {[
        thresholdPosition,
        {
          x: thresholdPosition.x,
          y: -thresholdPosition.y,
          z: thresholdPosition.z,
        },
      ].map((thresholdPos, index) => (
        <Box
          key={`threshold-${index}`}
          position={[thresholdPos.x, thresholdPos.y, thresholdPos.z]}
          args={[thresholdWidth, thresholdHeight, thresholdDepth]}
          castShadow={false}
        >
          <meshPhysicalMaterial {...metalMaterial} />
        </Box>
      ))}

      {/* ПОВОРАЧИВАЮЩАЯСЯ СТВОРКА ДВЕРИ */}
      {/* Группа поворота расположена в точке петель */}
      <group
        position={[hingeX, 0, 0]} // Перемещаем в точку петель
        rotation={[0, doorRotation, 0]} // Поворачиваем группу
      >
        {/* Компенсируем смещение - сдвигаем створку обратно */}
        <group position={[-hingeX, 0, 0]}>
          {/* Основное стекло двери */}
          <Box
            castShadow={false}
            receiveShadow={false}
            ref={meshRef}
            args={[element.width, element.height, element.depth]}
            onClick={() => onSelect(element.id)}
          >
            <meshPhysicalMaterial {...glassMaterial} />
          </Box>

          {/* Ручки двери */}
          {[
            handlePositions,
            {
              x: handlePositions.x,
              y: handlePositions.y,
              z: -handlePositions.z,
            },
          ].map((handlePos, index) => (
            <Box
              key={`handle-${index}`}
              position={[handlePos.x, handlePos.y, handlePos.z]}
              args={[handleWidth, handleHeight, handleDepth]}
              castShadow={false}
            >
              <meshPhysicalMaterial {...metalMaterial} />
            </Box>
          ))}

          {/* Крепления ручек */}
          {[
            handleBindingPositions,
            {
              x: handleBindingPositions.x,
              y: handleBindingPositions.y - handleHeight,
              z: handleBindingPositions.z,
            },
          ].map((handleBindingPos, index) => (
            <Box
              key={`handle-binding-${index}`}
              position={[
                handleBindingPos.x,
                handleBindingPos.y,
                handleBindingPos.z,
              ]}
              args={[
                handleBindingWidth,
                handleBindingHeight,
                handleBindingDepth,
              ]}
              castShadow={false}
            >
              <meshPhysicalMaterial {...metalMaterial} />
            </Box>
          ))}
        </group>
      </group>
    </group>
  );
};
