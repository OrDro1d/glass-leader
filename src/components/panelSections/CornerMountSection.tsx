// @components/panelSections/CornerMountsSection.tsx
import React from "react";

type CornerMountsSectionProps = {
  showCornerMounts: boolean;
  toggleCornerMount: () => void;
  className?: string;
};

export const CornerMountsSection: React.FC<CornerMountsSectionProps> = ({
  showCornerMounts,
  toggleCornerMount,
  className,
}) => {
  return (
    <section className={`mt-4 border-t pt-4 ${className || ""}`}>
      <h3 className="text-lg font-semibold mb-2">Угловые крепления</h3>

      <label className="flex items-center gap-3 select-none cursor-pointer">
        <input
          name="show-corner-mounts"
          type="checkbox"
          className="h-5 w-5 accent-blue-600"
          checked={showCornerMounts}
          onChange={toggleCornerMount}
        />
        <span className="text-sm">Показывать угловые крепления</span>
      </label>

      {showCornerMounts && (
        <p className="text-xs text-red-500 mt-2">
          Боковые профили недоступны при включённых креплениях.
        </p>
      )}
    </section>
  );
};
