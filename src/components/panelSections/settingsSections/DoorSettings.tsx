import type { ShowerElement } from "@/types";

export const DoorSettings = ({
  selectedElement,
  openNaNoor,
  convertToGlass,
  className,
}: {
  selectedElement: ShowerElement;
  convertToGlass: (elementId: number) => void;
  openNaNoor: (elementId: number) => void;
  className?: string;
}) => {
  return (
    <div className={`space-y-2 ${className}`}>
      <button
        onClick={() => openNaNoor(selectedElement.id)}
        className="w-full bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 transition-colors"
        type="button"
      >
        {selectedElement.angle === 0 ? "🔓 Открыть дверь" : "🔒 Закрыть дверь"}
      </button>
      <button
        onClick={() => convertToGlass(selectedElement.id)}
        className="w-full bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition-colors"
        type="button"
      >
        🪟 Преобразовать в стекло
      </button>
    </div>
  );
};
