import type { ElementPosition, ElementTypeKeys, ShowerElement } from "@/types";
import * as THREE from "three";
import { ProfileDefaults } from "@/constants/elementDefaults.ts";
import { ElementTypes } from "@/constants/elementTypes.ts";
import type { ProfileElement } from "@/types/elements/ProfileElement.type.ts";

/**
 * Определяет является ли элемент душевой редактируемым элементом (дверью либо стеклом).
 *
 * @param type - Тип проверяемого элемента.
 * @returns Булевое `true` или `false`.
 * */
export const isMain = (type: ElementTypeKeys) =>
  type === ElementTypes.GLASS || type === ElementTypes.DOOR;

/**
 * Определяет положение всех элементов душевой при каждом рендере с учетом нижнего профиля.
 *
 * @param allElements - Элементы душевой.
 * @param showProfiles - Состояние, сигнализирующее о включенных профилях.
 * @param [showProfiles.left] - Установлен ли левый профиль или нет.
 * @param [showProfiles.top] - Установлен ли верхний профиль или нет.
 * @param [showProfiles.right] - Установлен ли правый профиль или нет.
 * @param [showProfiles.bottom ] - Установлен ли нижний профиль или нет.
 * @returns Массив координат для каждого элемента душевой.
 */
export const calculatePositions = (
  allElements: ShowerElement[],
  showProfiles: {
    left: boolean;
    top: boolean;
    right: boolean;
    bottom: boolean;
  },
): ElementPosition[] => {
  const positions: ElementPosition[] = [];

  const currentPosition = new THREE.Vector3(0, 0, 0);
  const currentDirection = new THREE.Vector3(1, 0, 0);
  let cumulativeRotation = 0;

  const baseHeight = showProfiles.bottom ? ProfileDefaults.BOTTOM.height : 0;

  allElements.forEach((element) => {
    const elementPosition = currentPosition
      .clone()
      .add(currentDirection.clone().multiplyScalar(element.width / 2));

    let elementRotation: number;
    if (element.type === ElementTypes.FILLER) {
      elementRotation = cumulativeRotation + element.angle * (Math.PI / 180);
    } else {
      elementRotation = cumulativeRotation;
    }

    positions.push({
      position: [
        elementPosition.x,
        element.height / 2 + baseHeight,
        elementPosition.z,
      ],
      rotation: [0, elementRotation, 0],
    });

    currentPosition.add(currentDirection.clone().multiplyScalar(element.width));

    if (element.type === ElementTypes.FILLER && element.angle !== 0) {
      const rotationAngle = element.angle * (Math.PI / 180);
      const rotationMatrix = new THREE.Matrix4().makeRotationY(rotationAngle);
      currentDirection.applyMatrix4(rotationMatrix);
      cumulativeRotation += rotationAngle;
    }
  });

  return positions;
};

/**
 * Создает профили для каждого элемента душевой по переданным параметрам. Профили необходимые
 * для отрисовки определяются параметром `showProfiles`.
 *
 * @param allElements - Элементы душевой.
 * @param positions - Положение всех элементов душевой.
 * @param showProfiles - Состояние, сигнализирующее о включенных профилях.
 * @param [showProfiles.left] - Установлен ли левый профиль или нет.
 * @param [showProfiles.top] - Установлен ли левый профиль или нет.
 * @param [showProfiles.right] - Установлен ли левый профиль или нет.
 * @param [showProfiles.bottom ] - Установлен ли левый профиль или нет.
 * @returns Массив координат для каждого элемента душевой.
 * */
export const generateProfiles = (
  allElements: ShowerElement[],
  positions: ElementPosition[],
  showProfiles: {
    left: boolean;
    top: boolean;
    right: boolean;
    bottom: boolean;
  },
) => {
  const generated: ProfileElement[] = [];
  let profileId = 50000;

  if (!positions.length) return generated;

  // Индексы первой и последней основной панели
  const firstMainIndex = 0;
  const lastMainIndex = allElements.length - 1;

  // Вспомогательная локальная ось X панели при повороте yaw
  const xAxis = (yaw: number) => [Math.cos(yaw), 0, -Math.sin(yaw)] as const;

  // Верх/низ для всех элементов
  allElements.forEach((element, index) => {
    const pos = positions[index];
    if (!pos) return;

    const yaw = pos.rotation[1]; // радианы из позиций

    if (showProfiles.top) {
      generated.push({
        ...ProfileDefaults.TOP,
        id: profileId++,
        width: element.width,
        position: [
          pos.position[0],
          pos.position[1] +
            element.height / 2 +
            ProfileDefaults.TOP.height / 2 +
            (element.type === ElementTypes.DOOR ? 0.05 : 0),
          pos.position[2],
        ],
        rotation: yaw, // number, не массив
      });
    }

    if (showProfiles.bottom) {
      generated.push({
        ...ProfileDefaults.BOTTOM,
        id: profileId++,
        width: element.width,
        position: [
          pos.position[0],
          pos.position[1] -
            element.height / 2 -
            ProfileDefaults.BOTTOM.height / 2,
          pos.position[2],
        ],
        rotation: yaw, // number, не массив
      });
    }
  });

  // Левая стойка по кромке первой основной панели
  if (showProfiles.left) {
    const el = allElements[firstMainIndex];
    const p = positions[firstMainIndex];
    if (p) {
      const yaw = p.rotation[1];
      const right = xAxis(yaw);
      const offset = el.width / 2 + ProfileDefaults.LEFT.width / 2;

      generated.push({
        ...ProfileDefaults.LEFT,
        id: profileId++,
        height: el.height,
        position: [
          p.position[0] - right[0] * offset,
          p.position[1],
          p.position[2] - right[2] * offset,
        ],
        rotation: yaw, // number, не массив
      });
    }
  }

  // Правая стойка по кромке последней основной панели
  if (showProfiles.right) {
    const el = allElements[lastMainIndex];
    const p = positions[lastMainIndex];
    if (p) {
      const yaw = p.rotation[1];
      const right = xAxis(yaw);
      const offset = el.width / 2 + ProfileDefaults.RIGHT.width / 2;

      generated.push({
        ...ProfileDefaults.RIGHT,
        id: profileId++,
        height: el.height,
        position: [
          p.position[0] + right[0] * offset,
          p.position[1],
          p.position[2] + right[2] * offset,
        ],
        rotation: yaw, // number, не массив
      });
    }
  }

  return generated;
};
