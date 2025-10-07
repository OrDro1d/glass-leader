import { ElementTypes } from "@/constants/elementTypes.ts";
import type { ProfileElement, ShowerElement } from "@/types";
import { GlassSettings } from "@components/panelSections/settingsSections/GlassSettings.tsx";
import { DoorSettings } from "@components/panelSections/settingsSections/DoorSettings.tsx";
import { ProfileSettings } from "@components/panelSections/settingsSections/ProfileSettings.tsx";
import { SizesSettings } from "@components/panelSections/settingsSections/SizesSettings.tsx";
import { FillerAngleSettings } from "@components/panelSections/settingsSections/FillerAngleSettings.tsx";

export const SelectedElementSettingsSection = ({
  selectedElement,
  convertToDoor,
  makeItSlide,
  openNaNoor,
  convertToGlass,
  updateElementSize,
  updateElementAngle,
  className,
}: {
  selectedElement: ShowerElement;
  convertToDoor: (elementId: number) => void;
  makeItSlide: (elementId: number) => void;
  convertToGlass: (elementId: number) => void;
  openNaNoor: (elementId: number) => void;
  updateElementSize: (
    elementId: number,
    property: keyof Pick<ShowerElement, "width" | "height" | "depth">,
    value: string,
  ) => void;
  updateElementAngle: (elementId: number, angle: string) => void;
  className?: string;
}) => {
  return (
    <div className={`mb-6 border-t pt-4 ${className}`}>
      <h3 className="text-lg font-semibold mb-3">
        Настройки элемента #{selectedElement.id}
      </h3>

      {/* Настройки для стекла */}
      {selectedElement.type === ElementTypes.GLASS && (
        <GlassSettings
          selectedElement={selectedElement}
          convertToDoor={convertToDoor}
        ></GlassSettings>
      )}

      {/* Настройки для двери */}
      {selectedElement.type === ElementTypes.DOOR && (
        <DoorSettings
          selectedElement={selectedElement}
          makeItSlide={makeItSlide}
          convertToGlass={convertToGlass}
          openNaNoor={openNaNoor}
        ></DoorSettings>
      )}

      {/* Настройки для профиля */}
      {selectedElement.type === ElementTypes.PROFILE && (
        <ProfileSettings
          selectedElement={selectedElement as ProfileElement}
        ></ProfileSettings>
      )}

      {/* Размеры элемента (только для основных элементов) */}
      {selectedElement.id < 10000 &&
        selectedElement.type !== ElementTypes.PROFILE && (
          <SizesSettings
            selectedElement={selectedElement}
            updateElementSize={updateElementSize}
          ></SizesSettings>
        )}

      {/* Настройка угла для филлеров */}
      {selectedElement.type === ElementTypes.FILLER && (
        <FillerAngleSettings
          selectedElement={selectedElement}
          updateElementAngle={updateElementAngle}
        ></FillerAngleSettings>
      )}
    </div>
  );
};
