import { useSortable } from "@dnd-kit/sortable";
// import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import drag from "@/public/assets/icons/drag.svg";
import Image from "next/image";
import { LinkButton } from "@/src/components/ui/button";
import { useParams, usePathname, useRouter } from "next/navigation";
import { ROUTES } from "@/src/types/constants/routes";
import Link from "next/link";
interface DraggableSpaceCardProps {
  id: string;
  title: string;
  itemsLength: number;
  subSpacesLength: number;
}
const DraggableSpaceCard = ({
  itemsLength,
  subSpacesLength,
  title,
  id,
}: DraggableSpaceCardProps) => {
  const pathname = usePathname();
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({
      id,
      data: {
        sortable: true,
      },
      animateLayoutChanges: () => true,
    });

  const href = pathname + "/" + ROUTES.DASHBOARD.SPACE_DETAILS(id);
  return (
    <Link href={href}>
      <div
        ref={setNodeRef}
        style={{
          transform: CSS.Transform.toString(transform),
          transition,
        }}
        className={` rounded-lg flex items-center gap-3 p-2 px-4 text-sm cursor-pointer bg-secondary-light`}
      >
        <div
          {...attributes}
          {...listeners}
          className="text-foreground-light cursor-grabbing touch-none "
        >
          <Image src={drag} alt="Drag Icon" />
        </div>

        <div className="flex flex-col gap-1 pb-1">
          <h1 className="text-lg">{title}</h1>
          <div className="flex gap-2">
            <div className="bg-white rounded-sm px-2 text-light-gray">
              {itemsLength} Items
            </div>
            <div className="bg-white rounded-sm px-2 text-light-gray">
              {subSpacesLength} Sub-Space
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default DraggableSpaceCard;
