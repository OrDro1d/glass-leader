import type { Dispatch, SetStateAction } from "react";
import type { ProfileElement } from "@/types";

export const ProfilesSection = ({
  profileElements,
  selectedElementId,
  setSelectedElementId,
  className,
}: {
  profileElements: ProfileElement[];
  selectedElementId: number;
  setSelectedElementId: Dispatch<SetStateAction<number>>;
  className?: string;
}) => {
  return (
    <section className={`mb-6 ${className}`}>
      <h3 className="text-lg font-semibold mb-3">
        Активные профили ({profileElements.length})
      </h3>
      <div className="space-y-2 max-h-32 overflow-y-auto">
        {profileElements.map((element) => (
          <div
            key={element.id}
            className={`p-2 border rounded cursor-pointer transition-all ${
              selectedElementId === element.id
                ? "border-green-500 bg-green-50"
                : "border-gray-200 hover:bg-gray-50"
            }`}
            onClick={() => setSelectedElementId(element.id)}
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-700">
                  #{element.id} - Профиль
                </div>
                <div className="text-xs text-gray-500">
                  {element.side === "top" && "⬆️ Потолок"}
                  {element.side === "bottom" && "⬇️ Пол"}
                  {element.side === "left" && "⬅️ Левая стена"}
                  {element.side === "right" && "➡️ Правая стена"}
                </div>
              </div>
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
