import type { ProfileElement, ShowerElementProps } from "@/types";
import { ElementTypes } from "@/constants/elementTypes.ts";
import { Glass } from "@components/showerElements/Glass.tsx";
import { Door } from "@components/showerElements/Door.tsx";
import { Filler } from "@components/showerElements/Filler.tsx";
import { Profile } from "@components/showerElements/Profile.tsx";
import { CornerMount } from "@components/showerElements/CornerMount.tsx";
import { SlidingDoor } from "@components/showerElements/SlidingDoor.tsx";

// Компонент элемента душевой
export const ElementSelector = ({
  element,
  position,
  rotation,
  onSelect,
  selected,
}: ShowerElementProps) => {
  const commonProps = {
    element,
    position,
    rotation,
    onSelect,
    selected,
  };
  switch (element.type) {
    case ElementTypes.GLASS:
      return <Glass {...commonProps} />;
    case ElementTypes.DOOR:
      return <Door {...commonProps} />;
    case ElementTypes.FILLER:
      return <Filler {...commonProps} />;
    case ElementTypes.PROFILE:
      return (
        <Profile
          {...commonProps}
          element={element as ProfileElement}
          side={(element as ProfileElement).side!}
        />
      );
    case ElementTypes.SLIDING_DOOR:
      return <SlidingDoor {...commonProps} />;
    case ElementTypes.CORNER_MOUNT:
      return <CornerMount {...commonProps}></CornerMount>;
    default:
      return <Filler {...commonProps} />;
  }
};
