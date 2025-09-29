import { ProjectPanel } from "@components/ProjectPanel.tsx";
import { ElementTypes } from "@/constants/elementTypes.ts";
import type { AutoFillerAngles, ElementTypeKeys, ShowerElement } from "@/types";
import {
  DoorDefaults,
  FillerDefaults,
  GlassDefaults,
} from "@/constants/elementDefaults.ts";
import {
  calculatePositions,
  generateProfiles,
  isMain,
} from "@/lib/functions.ts";
import { useMemo, useState } from "react";
import { ShowerCanvas } from "@components/ShowerCanvas.tsx";

export const ShowerBuilder = () => {
  const [userElements, setUserElements] = useState<ShowerElement[]>([
    GlassDefaults,
  ]);

  const [selectedElementId, setSelectedElementId] = useState<number>(1);
  const [nextId, setNextId] = useState<number>(2);

  // Состояние для отображения профилей
  const [showProfiles, setShowProfiles] = useState({
    top: false,
    bottom: false,
    left: false,
    right: false,
  });

  // Состояние для хранения углов автоматических filler'ов
  const [autoFillerAngles, setAutoFillerAngles] = useState<AutoFillerAngles>(
    {},
  );

  // Автоматические наполнители с учетом сохраненных углов
  const allElements = useMemo((): ShowerElement[] => {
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
  }, [userElements, autoFillerAngles]);
  // Определение позиций элементов душевой
  const positions = useMemo(
    () => calculatePositions(allElements, showProfiles),
    [allElements, showProfiles],
  );
  // Генерация профилей (переписанная)
  const profiles = useMemo(
    () => generateProfiles(allElements, positions, showProfiles),
    [allElements, positions, showProfiles],
  );

  // Объединяем основные элементы и профили
  const allElementsWithProfiles = useMemo((): ShowerElement[] => {
    return [...allElements, ...profiles];
  }, [allElements, profiles]);

  const addElement = (type: ElementTypeKeys): void => {
    const newElement: ShowerElement =
      type === ElementTypes.DOOR
        ? { ...DoorDefaults, id: nextId }
        : {
            ...GlassDefaults,
            id: nextId,
          };

    setUserElements((prev) => [...prev, newElement]);
    setNextId((prev) => prev + 1);
    setSelectedElementId(nextId);
  };

  const convertToDoor = (elementId: number): void => {
    setUserElements((prev) =>
      prev.map((el) =>
        el.id === elementId
          ? {
              ...el,
              type: ElementTypes.DOOR,
              width: DoorDefaults.width,
              height: DoorDefaults.height,
              depth: DoorDefaults.depth,
            }
          : el,
      ),
    );
  };

  const convertToGlass = (elementId: number): void => {
    setUserElements((prev) =>
      prev.map((el) =>
        el.id === elementId
          ? {
              ...el,
              type: ElementTypes.GLASS,
              width: GlassDefaults.width,
              height: GlassDefaults.height,
              depth: GlassDefaults.depth,
            }
          : el,
      ),
    );
  };

  const updateElementSize = (
    elementId: number,
    property: keyof Pick<ShowerElement, "width" | "height" | "depth">,
    value: string,
  ): void => {
    const numValue = parseFloat(value) || 0;
    if (elementId >= 10000) return;

    setUserElements((prev) =>
      prev.map((el) =>
        el.id === elementId ? { ...el, [property]: numValue } : el,
      ),
    );
  };

  const updateElementAngle = (elementId: number, angle: string): void => {
    const angleValue = parseFloat(angle) || 0;

    if (elementId >= 10000) {
      setAutoFillerAngles((prev) => ({
        ...prev,
        [elementId]: angleValue,
      }));
      return;
    }

    setUserElements((prev) =>
      prev.map((el) =>
        el.id === elementId && el.type === ElementTypes.FILLER
          ? { ...el, angle: angleValue }
          : el,
      ),
    );
  };

  const removeElement = (elementId: number): void => {
    if (elementId === 1) return;
    setUserElements((prev) => prev.filter((el) => el.id !== elementId));
    if (selectedElementId === elementId) {
      setSelectedElementId(allElements[0]?.id || 1);
    }
  };

  // Упрощенный расчет позиций профилей с корректным смещением к кромке

  const openNaNoor = (elementId: number) => {
    setUserElements((prev) =>
      prev.map((el) =>
        el.id === elementId ? { ...el, angle: el.angle === 0 ? 3 : 0 } : el,
      ),
    );
  };

  // Функции управления профилями
  const toggleProfile = (side: "top" | "bottom" | "left" | "right"): void => {
    setShowProfiles((prev) => ({
      ...prev,
      [side]: !prev[side],
    }));
  };

  // Определение выбранного элемента
  const selectedElement = allElementsWithProfiles.find(
    (el) => el.id === selectedElementId,
  );

  return (
    <>
      <ShowerCanvas
        allElements={allElements}
        profiles={profiles}
        positions={positions}
        selectedElementId={selectedElementId}
        setSelectedElementId={setSelectedElementId}
      ></ShowerCanvas>
      <ProjectPanel
        allElements={allElementsWithProfiles}
        showProfiles={showProfiles}
        updateElementAngle={updateElementAngle}
        updateElementSize={updateElementSize}
        selectedElementId={selectedElementId}
        setSelectedElementId={setSelectedElementId}
        convertToDoor={convertToDoor}
        convertToGlass={convertToGlass}
        removeElement={removeElement}
        selectedElement={selectedElement}
        addElement={addElement}
        toggleProfile={toggleProfile}
        openNaNoor={openNaNoor}
      />
    </>
  );
};
