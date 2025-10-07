import type { AutoFillerAngles, ElementPosition, ElementTypeKeys, ShowerElement } from "@/types";
import * as THREE from "three";
import {
  CornerMountDefaults,
  FillerDefaults,
  ProfileDefaults,
  RodDefaults
} from "@/constants/elementDefaults.ts";
import type { ProfileElement } from "@/types/elements/ProfileElement.type.ts";
import type { CornerMountElement } from "@/types/elements/CornerMountElement.type.ts";
import { ElementTypes } from "@/constants/elementTypes";
import type { RodElement } from "@/types/elements/RodElement.type.ts";

/**
 * Определяет является ли элемент душевой редактируемым элементом (дверью либо стеклом).
 *
 * @param type - Тип проверяемого элемента.
 * @returns Булевое `true` или `false`.
 * */
export const isMain = (type: ElementTypeKeys) =>
  type === ElementTypes.GLASS ||
  type === ElementTypes.DOOR ||
  type === ElementTypes.SLIDING_DOOR;

/**
 * Определяет положение всех элементов душевой при каждом рендере с учетом нижнего профиля.
 * Элементы вращаются вокруг центра филлера при изменении его угла.
 *
 * @param allElements - Элементы душевой.
 * @param showProfiles - Состояние, сигнализирующее о включенных профилях.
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
    // Центр текущего элемента
    const elementCenter = currentPosition
      .clone()
      .add(currentDirection.clone().multiplyScalar(element.width / 2));

    // Поворот элемента НЕ зависит от самого себя, только от предыдущих
    const elementRotation = cumulativeRotation;

    positions.push({
      position: [
        elementCenter.x,
        element.height / 2 + baseHeight,
        elementCenter.z,
      ],
      rotation: [0, elementRotation, 0],
    });

    // Перемещаемся к правой кромке текущего элемента
    currentPosition.add(currentDirection.clone().multiplyScalar(element.width));

    // Если это филлер с углом - поворачиваем ВОКРУГ ЦЕНТРА филлера
    if (element.type === ElementTypes.FILLER && element.angle !== 0) {
      const rotationAngle = element.angle * (Math.PI / 180);

      // Центр филлера - точка поворота
      const pivotPoint = elementCenter.clone();

      // Вектор от центра филлера до текущей позиции (правая кромка филлера)
      const offsetFromPivot = currentPosition.clone().sub(pivotPoint);

      // Поворачиваем этот вектор
      const rotationMatrix = new THREE.Matrix4().makeRotationY(rotationAngle);
      offsetFromPivot.applyMatrix4(rotationMatrix);

      // Новая позиция = центр филлера + повернутый вектор
      currentPosition.copy(pivotPoint).add(offsetFromPivot);

      // Поворачиваем направление
      currentDirection.applyMatrix4(rotationMatrix);

      // Обновляем накопленный угол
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

/**
 * Генерирует направляющие штанги для раздвижных дверей.
 * Штанга размещается в зазоре между стеклом и дверью, ближе к верху.
 *
 * @param allElements - Все элементы душевой (включая филлеры).
 * @param positions - Позиции всех элементов.
 * @returns Массив элементов штанг с позициями.
 */
export const generateRod = (
  allElements: ShowerElement[],
  positions: ElementPosition[],
): RodElement[] => {
  const generated: RodElement[] = [];
  let rodId = 200000;

  if (!positions.length || !allElements.length) return generated;

  // Вспомогательная функция для вычисления локальных осей
  const xAxis = (yaw: number) => [Math.cos(yaw), 0, -Math.sin(yaw)] as const;
  const zAxis = (yaw: number) => [Math.sin(yaw), 0, Math.cos(yaw)] as const;

  // Находим все раздвижные двери
  allElements.forEach((element, doorIndex) => {
    if (element.type !== ElementTypes.SLIDING_DOOR) return;

    const doorPos = positions[doorIndex];
    if (!doorPos) return;

    // Начальная точка - от стены (позиция первого элемента, левая кромка)
    const firstEl = allElements[0];
    const firstPos = positions[0];
    if (!firstPos) return;

    const firstYaw = firstPos.rotation[1];
    const firstRight = xAxis(firstYaw);

    // Стартовая позиция штанги - левая кромка первого элемента
    let currentPos = [
      firstPos.position[0] - firstRight[0] * (firstEl.width / 2),
      firstPos.position[1],
      firstPos.position[2] - firstRight[2] * (firstEl.width / 2),
    ] as [number, number, number];

    // Собираем сегменты штанги
    const segments: Array<{
      startPos: [number, number, number];
      endPos: [number, number, number];
      rotation: number;
      length: number;
      elementType: string; // Добавляем тип элемента
    }> = [];

    // Проходим все элементы ВКЛЮЧАЯ дверь
    for (let i = 0; i <= doorIndex; i++) {
      const el = allElements[i];
      const pos = positions[i];
      if (!pos) continue;

      const yaw = pos.rotation[1];
      const right = xAxis(yaw);

      // Конечная позиция сегмента - правая кромка элемента
      const endPos = [
        pos.position[0] + right[0] * (el.width / 2),
        pos.position[1],
        pos.position[2] + right[2] * (el.width / 2),
      ] as [number, number, number];

      const segmentLength = Math.sqrt(
        Math.pow(endPos[0] - currentPos[0], 2) +
          Math.pow(endPos[2] - currentPos[2], 2),
      );

      segments.push({
        startPos: currentPos,
        endPos: endPos,
        rotation: yaw,
        length: segmentLength,
        elementType: el.type, // Сохраняем тип элемента
      });

      currentPos = endPos;
    }

    // Высота штанги - ближе к верху двери
    const rodY =
      doorPos.position[1] + element.height / 2 - RodDefaults.offsetFromTop;

    // Размещаем штангу посередине между стеклом и дверью
    const rodOffsetZ = -RodDefaults.rodGap / 2;

    // Создаем штангу для каждого сегмента
    segments.forEach((segment, index) => {
      const segmentCenter = [
        (segment.startPos[0] + segment.endPos[0]) / 2,
        rodY,
        (segment.startPos[2] + segment.endPos[2]) / 2,
      ] as [number, number, number];

      // Применяем смещение между стеклом и дверью
      const segmentForward = zAxis(segment.rotation);
      const rodPosition = [
        segmentCenter[0] + segmentForward[0] * rodOffsetZ,
        segmentCenter[1],
        segmentCenter[2] + segmentForward[2] * rodOffsetZ,
      ] as [number, number, number];

      // Генерируем кронштейны для этого сегмента
      const brackets: Array<{
        position: [number, number, number];
        rotation: number;
      }> = [];

      // Генерируем крепления только если:
      // 1. Это НЕ филлер
      // 2. Это НЕ последний сегмент (не на самой двери)
      if (
        segment.elementType !== ElementTypes.FILLER &&
        index !== segments.length - 1
      ) {
        // Количество кронштейнов зависит от длины сегмента
        const numBrackets = segment.length > 1.2 ? 3 : 2;

        // Отступ от краев (15% от длины)
        const edgeMargin = segment.length * 0.15;

        for (let b = 0; b < numBrackets; b++) {
          // Несколько кронштейнов - с отступом от краев
          const usableLength = segment.length - 2 * edgeMargin;
          const t =
            (edgeMargin + (usableLength / (numBrackets - 1)) * b) /
            segment.length;

          const bracketLocalPos = [
            segment.startPos[0] + (segment.endPos[0] - segment.startPos[0]) * t,
            rodY,
            segment.startPos[2] + (segment.endPos[2] - segment.startPos[2]) * t,
          ] as [number, number, number];

          // Применяем смещение между стеклом и дверью
          const bracketPos = [
            bracketLocalPos[0] + segmentForward[0] * rodOffsetZ,
            bracketLocalPos[1],
            bracketLocalPos[2] + segmentForward[2] * rodOffsetZ,
          ] as [number, number, number];

          brackets.push({
            position: bracketPos,
            rotation: segment.rotation,
          });
        }
      }

      // Штанга генерируется всегда, но с пустым массивом brackets для филлеров
      generated.push({
        id: rodId++,
        type: ElementTypes.ROD,
        width: segment.length,
        height: RodDefaults.height,
        depth: RodDefaults.depth,
        angle: 0,
        position: rodPosition,
        rotation: segment.rotation,
        bracketWidth: RodDefaults.bracketWidth,
        bracketHeight: RodDefaults.bracketHeight,
        bracketDepth: RodDefaults.bracketDepth,
        offsetFromTop: RodDefaults.offsetFromTop,
        rodGap: RodDefaults.rodGap,
        brackets: brackets,
      });
    });
  });

  return generated;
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
  if (
    allElements[lastIndex].type !== ElementTypes.DOOR &&
    allElements[lastIndex].type !== ElementTypes.SLIDING_DOOR
  ) {
    const elR = allElements[lastIndex];
    const pR = positions[lastIndex];
    if (elR && pR) addForEdge(elR, pR, +1);
  }

  return generated;
};
