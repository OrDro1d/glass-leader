import type { ProfileElement } from "@/types";

export const ProfileSettings = ({
  selectedElement,
  className,
}: {
  selectedElement: ProfileElement;
  className?: string;
}) => {
  return (
    <div
      className={`p-3 bg-green-50 border border-green-200 rounded ${className}`}
    >
      <div className="text-sm text-green-800 flex items-center">
        <span className="mr-2">
          {selectedElement.side === "top" && "⬆️"}
          {selectedElement.side === "bottom" && "⬇️"}
          {selectedElement.side === "left" && "⬅️"}
          {selectedElement.side === "right" && "➡️"}
        </span>
        <strong>
          Профиль крепления (
          {selectedElement.side === "top"
            ? "потолок"
            : selectedElement.side === "bottom"
              ? "пол"
              : selectedElement.side === "left"
                ? "левая стена"
                : "правая стена"}
          )
        </strong>
      </div>
      <div className="text-xs text-green-600 mt-1">
        Автоматически генерируется и следует контуру душевой кабинки. Для
        отключения используйте переключатели профилей выше.
      </div>
    </div>
  );
};
