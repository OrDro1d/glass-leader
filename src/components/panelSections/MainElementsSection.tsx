import { ElementTypes } from "@/constants/elementTypes.ts";
import type { Dispatch, MouseEvent, SetStateAction } from "react";
import type { ShowerElement } from "@/types";

export const MainElementsSection = ({
  mainElements,
  selectedElementId,
  setSelectedElementId,
  removeElement,
  className,
}: {
  mainElements: ShowerElement[];
  selectedElementId: number;
  setSelectedElementId: Dispatch<SetStateAction<number>>;
  removeElement: (elementId: number) => void;
  className?: string;
}) => {
  return (
    <section className={`mb-6 ${className}`}>
      <h3 className="text-lg font-semibold mb-3">
        Основные элементы ({mainElements.length})
      </h3>
      <div className="space-y-2 max-h-40 overflow-y-auto">
        {mainElements.map((element) => (
          <div
            key={element.id}
            className={`p-3 border rounded cursor-pointer transition-all ${
              selectedElementId === element.id
                ? "border-blue-500 bg-blue-50 shadow-sm"
                : "border-gray-300 hover:bg-gray-50"
            }`}
            onClick={() => setSelectedElementId(element.id)}
          >
            <div className="flex justify-between items-start">
              <div>
                <span className="text-sm font-medium">
                  #{element.id} -{" "}
                  {element.type === ElementTypes.GLASS
                    ? "Стекло"
                    : element.type === ElementTypes.DOOR
                      ? "Дверь"
                      : "Другое"}
                </span>
                <div className="text-xs text-gray-600 mt-1">
                  {element.width.toFixed(2)}×{element.height.toFixed(2)}×
                  {element.depth.toFixed(2)}м
                </div>
              </div>
              {/* Кнопка удаления для последнего элемента */}
              {element.id !== 1 &&
                element === mainElements[mainElements.length - 1] && (
                  <button
                    onClick={(e: MouseEvent<HTMLButtonElement>) => {
                      e.stopPropagation();
                      removeElement(element.id);
                    }}
                    className="text-red-500 hover:text-red-700 transition-colors"
                    type="button"
                  >
                    ×
                  </button>
                )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
