import type { ChangeEvent } from "react";
import type { ShowerElement } from "@/types";

export const FillerAngleSettings = ({
  selectedElement,
  updateElementAngle,
  className,
}: {
  selectedElement: ShowerElement;
  updateElementAngle: (elementId: number, angle: string) => void;
  className?: string;
}) => {
  return (
    <div className={`mt-4 space-y-3 ${className}`}>
      <div>
        <label className="block text-sm font-medium mb-1">
          Угол поворота стены (градусы)
        </label>
        <input
          type="number"
          min="0"
          max="180"
          step="5"
          value={selectedElement.angle}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            updateElementAngle(selectedElement.id, e.target.value)
          }
          className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500"
        />
      </div>

      <div className="space-y-2">
        <div className="text-xs text-blue-600 bg-blue-50 p-2 rounded">
          <strong>Поворот стены:</strong> Все элементы после этого наполнителя
          будут повернуты на указанный угол как единая стена
        </div>

        {selectedElement.id >= 10000 && (
          <div className="text-xs text-green-600 bg-green-50 p-2 rounded">
            <strong>Автоматический наполнитель:</strong> Создается автоматически
            между стеклами и дверьми. Настройте угол для изменения направления
            стены.
          </div>
        )}
      </div>
    </div>
  );
};
