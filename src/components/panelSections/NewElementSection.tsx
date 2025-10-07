import { ElementTypes } from "@/constants/elementTypes.ts";
import type { ElementTypeKeys, ShowerElement } from "@/types";

export const AddNewElementSection = ({
  lastElement,
  addElement,
  className,
}: {
  lastElement: ShowerElement;
  addElement: (type: ElementTypeKeys) => void;
  className?: string;
}) => {
  return (
    <section className={`mb-6 ${className}`}>
      <h3 className="text-lg font-semibold mb-3">Добавить элемент</h3>
      <div className="space-y-2">
        <button
          onClick={() => addElement(ElementTypes.GLASS)}
          className="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
          type="button"
        >
          + Стекло
        </button>
        <button
          onClick={() => addElement(ElementTypes.DOOR)}
          className={`${
            lastElement.type === ElementTypes.DOOR
              ? "bg-gray-200 hover:bg-gray-200"
              : "bg-green-500  hover:bg-green-600"
          } w-full  text-white px-4 py-2 rounded transition-colors`}
          type="button"
          disabled={lastElement.type === ElementTypes.DOOR}
        >
          {lastElement.type === ElementTypes.DOOR
            ? "Нельзя ставить две двери подряд"
            : "+ Дверь"}
        </button>
      </div>
      <div className="text-xs text-gray-500 mt-2 bg-gray-50 p-2 rounded">
        Наполнители добавляются автоматически между стеклами и дверьми
      </div>
    </section>
  );
};
