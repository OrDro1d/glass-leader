import type { ShowerElement } from "@/types";
import type { Dispatch, SetStateAction } from "react";

export const AutoFillersSection = ({
  autoFillers,
  selectedElementId,
  setSelectedElementId,
  className,
}: {
  autoFillers: ShowerElement[];
  selectedElementId: number;
  setSelectedElementId: Dispatch<SetStateAction<number>>;
  className?: string;
}) => {
  return (
    <section className={`mb-6 ${className}`}>
      <h3 className="text-lg font-semibold mb-3">
        Соединители ({autoFillers.length})
      </h3>
      <div className="space-y-2 max-h-32 overflow-y-auto">
        {autoFillers.map((element) => (
          <div
            key={element.id}
            className={`p-2 border rounded cursor-pointer transition-all ${
              selectedElementId === element.id
                ? "border-orange-500 bg-orange-50"
                : "border-gray-200 hover:bg-gray-50"
            }`}
            onClick={() => setSelectedElementId(element.id)}
          >
            <div className="text-sm text-gray-700">
              #{element.id} - Автонаполнитель
              {element.angle !== 0 && (
                <span className="text-orange-600 ml-2">∠ {element.angle}°</span>
              )}
            </div>
            <div className="text-xs text-gray-500">
              {element.width.toFixed(2)}×{element.height.toFixed(2)}×
              {element.depth.toFixed(2)}м
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
