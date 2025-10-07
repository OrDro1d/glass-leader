import type { ProfileElement, ProjectPanelProps } from "@/types";
import { ElementTypes } from "@/constants/elementTypes.ts";
import { ProfileTogglesSection } from "@components/panelSections/ProfileTogglesSection.tsx";
import { MainElementsSection } from "@components/panelSections/MainElementsSection.tsx";
import { AutoFillersSection } from "@components/panelSections/AutoFillersSection.tsx";
import { AddNewElementSection } from "@components/panelSections/NewElementSection.tsx";
import { ProfilesSection } from "@components/panelSections/ProfilesSection.tsx";
import { SelectedElementSettingsSection } from "@components/panelSections/SelectedElementSettingsSection.tsx";
import { CornerMountsSection } from "@components/panelSections/CornerMountSection.tsx";

export const ProjectPanel = ({
  allElements,
  selectedElement,
  selectedElementId,
  setSelectedElementId,
  addElement,
  removeElement,
  convertToDoor,
  makeItSlide,
  convertToGlass,
  updateElementSize,
  updateElementAngle,
  showProfiles,
  showCornerMounts,
  toggleProfile,
  toggleCornerMounts,
  openNaNoor,
  className,
}: ProjectPanelProps & { className?: string }) => {
  // Фильтруем элементы по типам для правильного отображения
  const mainElements = allElements.filter(
    (el) => el.type !== ElementTypes.PROFILE && el.id < 10000,
  );
  const autoFillers = allElements.filter(
    (el) => el.type === ElementTypes.FILLER && el.id >= 10000,
  );
  const profileElements = allElements.filter(
    (el) => el.type === ElementTypes.PROFILE,
  );

  return (
    <aside
      className={`fixed top-0 right-0 bottom-0 w-96 bg-white shadow-lg p-4 overflow-y-auto ${className}`}
    >
      <h2 className="text-xl font-bold mb-4">Конструктор душевой</h2>

      {/* Секция добавления новых элементов */}
      <AddNewElementSection
        lastElement={allElements[allElements.length - 1]}
        addElement={addElement}
      ></AddNewElementSection>

      {/* Секция профилей крепления */}
      <ProfileTogglesSection
        profileElements={profileElements}
        showProfiles={showProfiles}
        toggleProfile={toggleProfile}
      ></ProfileTogglesSection>

      {/* Угловые крепления */}
      <CornerMountsSection
        showCornerMounts={showCornerMounts}
        toggleCornerMount={toggleCornerMounts}
      ></CornerMountsSection>

      {/* Основные элементы */}
      <MainElementsSection
        mainElements={mainElements}
        selectedElementId={selectedElementId}
        setSelectedElementId={setSelectedElementId}
        removeElement={removeElement}
      ></MainElementsSection>

      {/* Автоматические филлеры */}
      {autoFillers.length > 0 && (
        <AutoFillersSection
          autoFillers={autoFillers}
          selectedElementId={selectedElementId}
          setSelectedElementId={setSelectedElementId}
        ></AutoFillersSection>
      )}

      {/* Активные профили */}
      {profileElements.length > 0 && (
        <ProfilesSection
          profileElements={profileElements as ProfileElement[]}
          selectedElementId={selectedElementId}
          setSelectedElementId={setSelectedElementId}
        ></ProfilesSection>
      )}

      {/* Настройки выбранного элемента */}
      {selectedElementId && (
        <SelectedElementSettingsSection
          selectedElement={selectedElement!}
          convertToDoor={convertToDoor}
          makeItSlide={makeItSlide}
          convertToGlass={convertToGlass}
          openNaNoor={openNaNoor}
          updateElementSize={updateElementSize}
          updateElementAngle={updateElementAngle}
        ></SelectedElementSettingsSection>
      )}
    </aside>
  );
};
