import type { ChangeEvent } from "react";
import type { ShowerElement } from "@/types";

export const SizesSettings = ({
  selectedElement,
  updateElementSize,
  className,
}: {
  selectedElement: ShowerElement;
  updateElementSize: (
    elementId: number,
    property: keyof Pick<ShowerElement, "width" | "height" | "depth">,
    value: string,
  ) => void;
  className?: string;
}) => {
  return (
    <div className={`space-y-3 mt-4 ${className}`}>
      <label className="block text-sm font-medium mb-1">
        Ширина (м)
        <input
          name="width"
          type="number"
          min="0.1"
          max="5"
          step="0.05"
          value={selectedElement.width}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            updateElementSize(selectedElement.id, "width", e.target.value)
          }
          className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
        />
      </label>

      <label className="block text-sm font-medium mb-1">
        Высота (м)
        <input
          name="height"
          type="number"
          min="0.1"
          max="5"
          step="0.05"
          value={selectedElement.height}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            updateElementSize(selectedElement.id, "height", e.target.value)
          }
          className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
        />
      </label>
      <label className="block text-sm font-medium mb-1">
        Толщина (м)
        <input
          name="depth"
          type="number"
          min="0.01"
          max="1"
          step="0.005"
          value={selectedElement.depth}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            updateElementSize(selectedElement.id, "depth", e.target.value)
          }
          className="w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
        />
      </label>
    </div>
  );
};
