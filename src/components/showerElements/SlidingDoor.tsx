import { Box } from "@react-three/drei";
import { useRef } from "react";
import type { DoorElementProps } from "@/types";
import * as THREE from "three";
import { GlassDefaults, MetalDefaults } from "@/constants/materialDefaults.ts";

export const SlidingDoor = ({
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

  const metalMaterial = selected
    ? {
        ...MetalDefaults.SELECTED,
      }
    : { ...MetalDefaults.BASE };

  // Длинная вертикальная ручка
  const handleWidth = 0.03;
  const handleHeight = 0.3;
  const handleDepth = 0.02;

  // Крепления ручек
  const handleBindingWidth = handleWidth;
  const handleBindingHeight = handleDepth;
  const handleBindingDepth = element.depth + 0.08 + handleDepth * 2;

  // Позиция петель - это наша точка поворота
  const hingeX = -element.width / 2;

  const handlePositions = {
    x: element.width / 2 - 0.05,
    y: 0,
    z: element.depth / 2 + 0.05,
  };

  const handleBindingPositions = {
    x: handlePositions.x,
    y: handlePositions.y + handleHeight / 2 + handleBindingHeight / 2,
    z: 0,
  };

  // Параметры направляющей штанги
  const railHeight = 0.04; // Высота профиля
  const railOffsetFromTop = 0.1; // Отступ от верха двери
  const railY = element.height / 2 - railOffsetFromTop; // Позиция штанги по высоте

  // Параметры роликов
  const rollerRadius = 0.025; // Большие верхние ролики
  const rollerThickness = 0.03;

  // Все ролики на передней поверхности двери
  const rollerZPosition = element.depth / 2;

  return (
    <group position={position} rotation={rotation}>
      {/* ПОВОРАЧИВАЮЩАЯСЯ СТВОРКА ДВЕРИ */}
      <group position={[hingeX, 0, 0]} rotation={[0, doorRotation, 0]}>
        <group position={[-hingeX, 0, 0]}>
          {/* СИСТЕМА РОЛИКОВ - 2 комплекта (левый и правый) */}
          {[-element.width / 3, element.width / 3].map((xPos, idx) => (
            <group key={`roller-set-${idx}`} position={[xPos, railY, 0]}>
              {/* ВЕРХНИЙ РОЛИК */}
              <group
                position={[0, railHeight / 2 + rollerRadius, rollerZPosition]}
              >
                {/* Колесо верхнего ролика */}
                <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
                  <cylinderGeometry
                    args={[rollerRadius, rollerRadius, rollerThickness, 24]}
                  />
                  <meshPhysicalMaterial {...metalMaterial} />
                </mesh>
              </group>

              {/* НИЖНИЙ РОЛИК */}
              <group
                position={[
                  0,
                  railHeight / 2 - rollerRadius - railHeight,
                  rollerZPosition,
                ]}
              >
                {/* Колесо нижнего ролика */}
                <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
                  <cylinderGeometry
                    args={[rollerRadius, rollerRadius, rollerThickness, 24]}
                  />
                  <meshPhysicalMaterial {...metalMaterial} />
                </mesh>
              </group>
            </group>
          ))}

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
              castShadow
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
              castShadow
            >
              <meshPhysicalMaterial {...metalMaterial} />
            </Box>
          ))}
        </group>
      </group>
    </group>
  );
};
