import DynamicModal from "@/src/components/common/modals/dynamic-modal";
import { BasicModalProps } from "@/src/types/interfaces/common";
import SpaceSelector from "./space-selector";
import { Button } from "@/src/components/ui/button";

const FilterItemsModal = ({ openModal, setOpenModal }: BasicModalProps) => {
  return (
    <DynamicModal
      openModal={openModal}
      setOpenModal={setOpenModal}
      title="Filters"
      className="sm:min-h-[95dvh] left-[50%] sm:left-[65%] xl:left-[82%]"
      showCancelIcon={true}
    >
      <h1 className="text-[#626D6F]">Select Floor</h1>

      {/* Floor buttons */}
      <div className="flex flex-wrap gap-2">
        {Array.from({ length: 3 }).map((_, index) => (
          <Button
            key={index}
            className="bg-secondary-light text-primary py-2! hover:bg-secondary-light/80"
          >
            Floor {index + 1}
          </Button>
        ))}
      </div>

      <p className="text-[#626D6F] my-2">Select Space & Sub-Space</p>
      <SpaceSelector
        className=" bg-white max-h-[70dvh]! overflow-y-auto"
        labelClassName="border-b-1! pl-2! pr-0! py-2! "
        itemClassName="border-none pl-5! pr-0! py-4!"
      />
      <div className="flex justify-between gap-6 h-[10dvh] items-end">
        <Button className="flex-1 text-primary bg-white border hover:bg-white">
          Reset
        </Button>
        <Button className="flex-1">Show Results</Button>
      </div>
    </DynamicModal>
  );
};

export default FilterItemsModal;
