import type { AutoFillerAngles, ElementPosition, ElementTypeKeys, ShowerElement } from "@/types";
import * as THREE from "three";
import {
  CornerMountDefaults,
  FillerDefaults,
  ProfileDefaults
} from "@/constants/elementDefaults.ts";
import type { ProfileElement } from "@/types/elements/ProfileElement.type.ts";
import type { CornerMountElement } from "@/types/elements/CornerMountElement.type.ts";
import { ElementTypes } from "@/constants/elementTypes";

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
 * @param showCornerMount - Флаг о наличии угловых креплений. В случае их наличия профили не
 * устанавливаются.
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
  showCornerMount: boolean,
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

  // В случае наличия угловых креплений профили не устанавливаются
  if (showCornerMount) return generated;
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
        height:
          el.height +
          (showProfiles.top ? ProfileDefaults.TOP.height : 0) +
          (showProfiles.bottom ? ProfileDefaults.BOTTOM.height : 0),
        position: [
          p.position[0] - right[0] * offset,
          p.position[1] +
            (showProfiles.top ? ProfileDefaults.TOP.height / 2 : 0) -
            (showProfiles.bottom ? ProfileDefaults.BOTTOM.height / 2 : 0),
          p.position[2] - right[2] * offset,
        ],
        rotation: yaw, // number, не массив
      });
    }
  }

  // Правая стойка по кромке последней основной панели
  if (
    showProfiles.right &&
    allElements[lastMainIndex].type !== ElementTypes.DOOR
  ) {
    const el = allElements[lastMainIndex];
    const p = positions[lastMainIndex];
    if (p) {
      const yaw = p.rotation[1];
      const right = xAxis(yaw);
      const offset = el.width / 2 + ProfileDefaults.RIGHT.width / 2;

      generated.push({
        ...ProfileDefaults.RIGHT,
        id: profileId++,
        height:
          el.height +
          (showProfiles.top ? ProfileDefaults.TOP.height : 0) +
          (showProfiles.bottom ? ProfileDefaults.BOTTOM.height : 0),
        position: [
          p.position[0] + right[0] * offset,
          p.position[1] +
            (showProfiles.top ? ProfileDefaults.TOP.height / 2 : 0) -
            (showProfiles.bottom ? ProfileDefaults.BOTTOM.height / 2 : 0),
          p.position[2] + right[2] * offset,
        ],
        rotation: yaw, // number, не массив
      });
    }
  }

  return generated;
};

/**
 * Автоматически генерирует заполнитель между элементами душевой.
 *
 * @param userElements - Пользовательские элементы, добавляемые вручную пользователем.
 * @param autoFillerAngles - Углы заполнителей.
 * @returns Массив заполнителей.
 */
export const generateFillers = (
  userElements: ShowerElement[],
  autoFillerAngles: AutoFillerAngles,
) => {
  const result: ShowerElement[] = [];
  let autoFillerId = 10000;

  userElements.forEach((element, index) => {
    result.push(element);

    // Добавляем filler только между элементами (не после последнего)
    if (isMain(element.type) && index < userElements.length - 1) {
      const nextElement = userElements[index + 1];
      if (isMain(nextElement.type)) {
        const fillerId = autoFillerId++;
        result.push({
          ...FillerDefaults,
          id: fillerId,
          type: ElementTypes.FILLER,
          angle: autoFillerAngles[fillerId] || 0,
        });
      }
    }
  });
  return result;
};

export const generateCornerMounts = (
  allElements: ShowerElement[],
  positions: ElementPosition[],
  showCornerMount: boolean,
  showProfiles: {
    left: boolean;
    top: boolean;
    right: boolean;
    bottom: boolean;
  },
): CornerMountElement[] => {
  const generated: CornerMountElement[] = [];
  if (showProfiles.left || showProfiles.right || !showCornerMount)
    return generated;

  let mountId = 100000;
  if (!positions.length || !allElements.length) return generated;

  const firstIndex = 0;
  const lastIndex = allElements.length - 1;

  const xAxis = (yaw: number) => [Math.cos(yaw), 0, -Math.sin(yaw)] as const; // right
  const zAxis = (yaw: number) => [Math.sin(yaw), 0, Math.cos(yaw)] as const; // forward (glass normal)

  const yOffsets = (elHeight: number) => {
    const margin = Math.min(elHeight * 0.1, 0.2);
    const y = elHeight / 2 - (CornerMountDefaults.height / 2 + margin);
    return [y, -y] as const;
  };

  const EPS = 0.001; // 1 мм на сцену масштаба в метрах (подберите под свои единицы)

  const addForEdge = (
    el: ShowerElement,
    p: ElementPosition,
    edgeSign: 1 | -1,
  ) => {
    const yaw = p.rotation[1];
    const right = xAxis(yaw);
    const fwd = zAxis(yaw);

    const edgeCenter = [
      p.position[0] + right[0] * edgeSign * (el.width / 2),
      p.position[1],
      p.position[2] + right[2] * edgeSign * (el.width / 2),
    ] as const;

    const [yTop, yBot] = yOffsets(el.height);

    // Смещение наружу «на стекле»: центр крепления оказывается вне стекла
    const zOffOnGlass = el.depth / 2 + CornerMountDefaults.depth / 2 + EPS;

    const pushPairAt = (yLocal: number) => {
      // Уводим внутрь от торца на половину ширины крепления, чтобы не торчало за торец
      const baseInward = [
        edgeCenter[0] - right[0] * edgeSign * (CornerMountDefaults.width / 2),
        edgeCenter[1] + yLocal,
        edgeCenter[2] - right[2] * edgeSign * (CornerMountDefaults.width / 2),
      ] as const;

      // Половинки по разные стороны стекла, каждая — снаружи от плоскости стекла
      const front = [
        baseInward[0] + fwd[0] * zOffOnGlass,
        baseInward[1],
        baseInward[2] + fwd[2] * zOffOnGlass,
      ] as const;

      const back = [
        baseInward[0] - fwd[0] * zOffOnGlass,
        baseInward[1],
        baseInward[2] - fwd[2] * zOffOnGlass,
      ] as const;

      generated.push({
        ...CornerMountDefaults,
        id: mountId++,
        position: front as unknown as [number, number, number],
        rotation: yaw,
      });

      generated.push({
        ...CornerMountDefaults,
        id: mountId++,
        position: back as unknown as [number, number, number],
        rotation: yaw,
      });
    };

    pushPairAt(yTop);
    pushPairAt(yBot);
  };

  // Левая кромка первой панели
  const elL = allElements[firstIndex];
  const pL = positions[firstIndex];
  if (elL && pL) addForEdge(elL, pL, -1);

  // Правая кромка последней панели (не ставим на дверь)
  if (allElements[lastIndex].type !== ElementTypes.DOOR) {
    const elR = allElements[lastIndex];
    const pR = positions[lastIndex];
    if (elR && pR) addForEdge(elR, pR, +1);
  }

  return generated;
};
