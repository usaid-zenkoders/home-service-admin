import { useGetPropertyFloors } from "@/src/app/services/axios/property/queries/get-property-floors";
import { useGetPropertySpaces } from "@/src/app/services/axios/property/spaces/queries/get-spaces";
import SearchBar from "@/src/components/common/search-bar";
import { CustomTabs } from "@/src/components/common/tabs";
import AddSpaceModal from "@/src/components/dashboard/property/space/add-space-modal";
import AddSubSpaceModal from "@/src/components/dashboard/property/space/add-sub-space-modal";
import DraggableSpaceCard from "@/src/components/dashboard/property/space/draggable.card";
import NoSpacePlaceholder from "@/src/components/dashboard/property/space/no-space-placeholder";
import { Button } from "@/src/components/ui/button";
import { Skeleton } from "@/src/components/ui/skeleton";
import { useFloorOptions } from "@/src/hooks/use-floor-options";
import { PROPERTY_TABS_ENUM } from "@/src/types/constants/property";
import { IPropertySpace } from "@/src/types/interfaces/space";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  rectSortingStrategy,
} from "@dnd-kit/sortable";
import { PlusIcon } from "lucide-react";
import { useParams, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

type Space = {
  id: string;
  name: string;
  subSpaces?: Partial<IPropertySpace[]>;
};

const PropertySpaces = () => {
  const params = useParams();
  const propertyId = params.id as string;
  const searchParams = useSearchParams();
  // States
  const [initialSpaces, setInitialSpaces] = useState<Space[]>([]);
  const [spaces, setSpaces] = useState<Space[]>(initialSpaces);
  const [hasChanged, setHasChanged] = useState(false);
  const [openModal, setOpenModal] = useState<boolean>(false);
  const [openSubspaceModal, setOpenSubspaceModal] = useState<boolean>(false);

  const sensors = useSensors(useSensor(PointerSensor));

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = spaces.findIndex((i) => i.id === active.id);
    const newIndex = spaces.findIndex((i) => i.id === over.id);

    const newArr = arrayMove(spaces, oldIndex, newIndex);
    setSpaces(newArr);
    if (oldIndex !== newIndex) {
      setHasChanged(true);
    }
  };

  const handleResetChanges = () => {
    setSpaces(initialSpaces);
    setHasChanged(false);
  };

  const { floorOptions, isLoading } = useFloorOptions(propertyId);

  const floorId = searchParams?.get("tab")
    ? searchParams?.get("tab")
    : floorOptions?.[0]?.value;
  const { data, isLoading: IsSpaceLoading } = useGetPropertySpaces(
    propertyId,
    floorId,
  );

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSpaces(data?.spaces ?? []);
    setInitialSpaces(data?.spaces ?? []);
  }, [data, searchParams, floorOptions]);

  const sortableIds = useMemo(() => spaces.map((s) => s.id), [spaces]);

  if (data && spaces.length === 0 && data?.property?.spaces?.length == 0) {
    return <NoSpacePlaceholder />;
  }
  return (
    <div className="flex flex-col gap-6 ">
      <div className="flex gap-2 justify-between ">
        <h1 className="text-2xl font-medium ">Space</h1>
        <div className="flex gap-2 pr-3 sm:pr-0">
          <Button
            className="py-2!  sm:py-5!  font-semibold text-sm!  px-2! sm:px-4! sm:text-base!"
            onClick={() => setOpenModal(true)}
          >
            <PlusIcon />
            Add Space
          </Button>
          <Button
            className="bg-[#384995] hover:bg-[#384995]/80 sm:py-5! px-2! sm:px-4!  font-semibold text-sm! sm:text-base!  "
            onClick={() => setOpenSubspaceModal(true)}
          >
            <PlusIcon />
            Add Sub-Space
          </Button>
        </div>
      </div>

      <div className="flex justify-between">
        <CustomTabs
          tabs={floorOptions ?? []}
          className="font-normal h-8! data-[state=active]:bg-primary data-[state=active]:text-white bg-secondary-light py-4! "
          // setTab={setTab}
          // tab={tab}
          tabListClassName="bg-white gap-2"
          isLoading={isLoading}
        />
        <SearchBar search="" setSearch={() => {}} className="py-1! max-w-100" />
      </div>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={sortableIds} strategy={rectSortingStrategy}>
          <div className="grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-3 flex-1 gap-x-4 auto-rows-min max-h-80 overflow-y-auto gap-y-4">
            {IsSpaceLoading ? (
              Array.from({ length: 6 }).map((_, index) => (
                <Skeleton
                  className="w-full max-w-112.5 h-32 sm:h-36 md:h-40 lg:h-37.5"
                  key={index}
                />
              ))
            ) : spaces.length === 0 ? (
              <div className="text-primary font-medium text-2xl min-w-[80dvw] min-h-[15dvw] flex justify-center items-center ">
                No Space Found
              </div>
            ) : (
              spaces.map((space) => (
                <DraggableSpaceCard
                  key={space.id}
                  id={space.id}
                  title={space.name}
                  itemsLength={0}
                  subSpacesLength={space.subSpaces?.length ?? 0}
                />
              ))
            )}
          </div>
        </SortableContext>
      </DndContext>
      {hasChanged && (
        <div className="flex justify-between items-end px-2 sm:px-0 ">
          <Button
            className="border border-gray-200 font-medium bg-white text-black py-5! hover:bg-white"
            onClick={handleResetChanges}
          >
            Cancel
          </Button>
          <Button className="py-5!">Create</Button>
        </div>
      )}
      <AddSpaceModal setOpenModal={setOpenModal} openModal={openModal} />
      <AddSubSpaceModal
        setOpenModal={setOpenSubspaceModal}
        openModal={openSubspaceModal}
      />
    </div>
  );
};

export default PropertySpaces;
