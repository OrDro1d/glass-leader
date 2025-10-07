import { ProjectPanel } from "@components/ProjectPanel.tsx";
import { ElementTypes } from "@/constants/elementTypes.ts";
import type {
  AutoFillerAngles,
  ElementPosition,
  ElementTypeKeys,
  ProfileElement,
  ShowerElement,
} from "@/types";
import {
  DoorDefaults,
  GlassDefaults,
  SlidingDoorDefaults,
} from "@/constants/elementDefaults.ts";
import {
  calculatePositions,
  generateCornerMounts,
  generateFillers,
  generateProfiles,
  generateRod,
} from "@/lib/functions.ts";
import { useMemo, useState } from "react";
import { ShowerCanvas } from "@components/ShowerCanvas.tsx";
import type { CornerMountElement } from "@/types/elements/CornerMountElement.type.ts";
import type { RodElement } from "@/types/elements/RodElement.type.ts";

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

  const [showCornerMounts, setShowCornerMounts] = useState<boolean>(true);

  // Состояние для хранения углов автоматических filler'ов
  const [autoFillerAngles, setAutoFillerAngles] = useState<AutoFillerAngles>(
    {},
  );
  // Автоматические наполнители с учетом сохраненных углов
  const allElements: ShowerElement[] = useMemo(
    () => generateFillers(userElements, autoFillerAngles),
    [userElements, autoFillerAngles],
  );
  // Определение позиций элементов душевой
  const positions: ElementPosition[] = useMemo(
    () => calculatePositions(allElements, showProfiles),
    [allElements, showProfiles],
  );
  // Генерация профилей (переписанная)
  const profiles: ProfileElement[] = useMemo(
    () =>
      generateProfiles(allElements, positions, showProfiles, showCornerMounts),
    [allElements, positions, showProfiles, showCornerMounts],
  );
  const rods: RodElement[] = useMemo(
    () => generateRod(allElements, positions),
    [allElements, positions],
  );
  // Догадаетесь
  const cornerMounts: CornerMountElement[] = useMemo(
    () =>
      generateCornerMounts(
        allElements,
        positions,
        showCornerMounts,
        showProfiles,
      ),
    [allElements, positions, showCornerMounts, showProfiles],
  );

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

  const makeItSlide = (elementId: number): void => {
    setUserElements((prev) =>
      prev.map((el) =>
        el.id === elementId
          ? {
              ...el,
              type: ElementTypes.SLIDING_DOOR,
              width: SlidingDoorDefaults.width,
              height: SlidingDoorDefaults.height,
              depth: SlidingDoorDefaults.depth,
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

  // Функция управления профилями
  const toggleProfile = (side: "top" | "bottom" | "left" | "right"): void => {
    setShowProfiles((prev) => ({
      ...prev,
      [side]: !prev[side],
    }));
  };

  // Функция управления угловыми креплениями
  const toggleCornerMount = (): void => {
    setShowCornerMounts((prev) => !prev);
  };

  // Объединяем основные элементы и профили
  const allElementsWithProfiles = useMemo((): ShowerElement[] => {
    return [...allElements, ...profiles];
  }, [allElements, profiles]);

  // Определение выбранного элемента
  const selectedElement = allElementsWithProfiles.find(
    (el) => el.id === selectedElementId,
  );

  return (
    <>
      <ShowerCanvas
        allElements={allElements}
        profiles={profiles}
        rods={rods}
        cornerMounts={cornerMounts}
        positions={positions}
        selectedElementId={selectedElementId}
        setSelectedElementId={setSelectedElementId}
      ></ShowerCanvas>
      <ProjectPanel
        allElements={allElementsWithProfiles}
        selectedElement={selectedElement}
        showProfiles={showProfiles}
        showCornerMounts={showCornerMounts}
        updateElementAngle={updateElementAngle}
        updateElementSize={updateElementSize}
        selectedElementId={selectedElementId}
        setSelectedElementId={setSelectedElementId}
        convertToDoor={convertToDoor}
        makeItSlide={makeItSlide}
        convertToGlass={convertToGlass}
        removeElement={removeElement}
        addElement={addElement}
        toggleProfile={toggleProfile}
        toggleCornerMounts={toggleCornerMount}
        openNaNoor={openNaNoor}
      />
    </>
  );
};
