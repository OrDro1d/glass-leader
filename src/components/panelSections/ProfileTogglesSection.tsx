import type { ShowerElement } from "@/types";

export const ProfileTogglesSection = ({
  profileElements,
  toggleProfile,
  showProfiles,
  className,
}: {
  showProfiles: {
    top: boolean;
    bottom: boolean;
    left: boolean;
    right: boolean;
  };
  toggleProfile: (side: "top" | "bottom" | "left" | "right") => void;
  profileElements: ShowerElement[];
  className?: string;
}) => {
  return (
    <section className={`mb-6 ${className}`}>
      <h3 className="text-lg font-semibold mb-3">
        Профили крепления
        {profileElements.length > 0 && (
          <span className="text-sm font-normal text-gray-600">
            ({profileElements.length})
          </span>
        )}
      </h3>
      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={() => toggleProfile("top")}
          className={`px-3 py-2 rounded text-sm transition-colors ${
            showProfiles.top
              ? "bg-green-500 hover:bg-green-600 text-white shadow-md"
              : "bg-gray-500 hover:bg-gray-600 text-white"
          }`}
          type="button"
        >
          {showProfiles.top ? "✓ " : ""}⬆️ Потолок
        </button>
        <button
          onClick={() => toggleProfile("bottom")}
          className={`px-3 py-2 rounded text-sm transition-colors ${
            showProfiles.bottom
              ? "bg-green-500 hover:bg-green-600 text-white shadow-md"
              : "bg-gray-500 hover:bg-gray-600 text-white"
          }`}
          type="button"
        >
          {showProfiles.bottom ? "✓ " : ""}⬇️ Пол
        </button>
        <button
          onClick={() => toggleProfile("left")}
          className={`px-3 py-2 rounded text-sm transition-colors ${
            showProfiles.left
              ? "bg-green-500 hover:bg-green-600 text-white shadow-md"
              : "bg-gray-500 hover:bg-gray-600 text-white"
          }`}
          type="button"
        >
          {showProfiles.left ? "✓ " : ""}⬅️ Левая стена
        </button>
        <button
          onClick={() => toggleProfile("right")}
          className={`px-3 py-2 rounded text-sm transition-colors ${
            showProfiles.right
              ? "bg-green-500 hover:bg-green-600 text-white shadow-md"
              : "bg-gray-500 hover:bg-gray-600 text-white"
          }`}
          type="button"
        >
          {showProfiles.right ? "✓ " : ""}➡️ Правая стена
        </button>
      </div>
      <div className="text-xs text-gray-500 mt-2 bg-gray-50 p-2 rounded">
        Профили автоматически следуют контуру душевой кабинки, включая все углы
        и повороты
      </div>
    </section>
  );
};
