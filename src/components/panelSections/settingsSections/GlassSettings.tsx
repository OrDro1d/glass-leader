import type { ShowerElement } from "@/types";

export const GlassSettings = ({
  selectedElement,
  convertToDoor,
  className,
}: {
  selectedElement: ShowerElement;
  convertToDoor: (elementId: number) => void;
  className?: string;
}) => {
  return (
    <div className={`space-y-2 ${className}`}>
      <button
        onClick={() => convertToDoor(selectedElement.id)}
        className="w-full bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 transition-colors"
        type="button"
      >
        🚪 Преобразовать в дверь
      </button>
    </div>
  );
};
