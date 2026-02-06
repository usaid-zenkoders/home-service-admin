import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";

const DraggableCard = () => {
  const { setNodeRef, attributes, listeners, transform, isDragging } =
    useDraggable({
      id: Math.random.toString(),
      data: {
        from: "toolbox",
      },
    });

  return (
    <div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        opacity: isDragging ? 0 : 1,
      }}
      className={` rounded-lg flex items-center gap-2 p-2 px-4 text-sm cursor-pointer bg-secondary-light`}
    >
      <div
        {...attributes}
        {...listeners}
        className="p-2 text-foreground-light cursor-grabbing touch-none"
      >
        ⠿
      </div>
    </div>
  );
};

export default DraggableCard;
