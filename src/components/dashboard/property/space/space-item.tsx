"use client";
import tickUnfilled from "@/public/assets/icons/tick-unfilled.svg";
import tickfilled from "@/public/assets/icons/tick-filled.svg";
import Image from "next/image";
import { BasicDropdown } from "@/src/components/common/dropdown";
import { PROPERTY_TYPE_OPTIONS } from "@/src/types/constants/property";
import AddFloorModal from "../add-floor-modal";
import { useState } from "react";
interface SpaceItemProps {
  title: string;
  floor: string;
}
const SpaceItem = ({ title, floor }: SpaceItemProps) => {
  const [openModal, setOpenModal] = useState<boolean>(false);

  return (
    <div className="flex items-center justify-between border-b  py-6 cursor-pointer hover:bg-primary-80 px-2 rounded-md">
      <div className="flex gap-2 items-center justify-between w-full">
        <div className="flex gap-2 items-center">
          <Image
            src={title === "Bedroom 1" ? tickfilled : tickUnfilled}
            alt="Unselected Space"
          />

          <p className="font-medium">{title}</p>
        </div>
        <BasicDropdown
          fieldName=""
          isLoading={false}
          required={true}
          options={PROPERTY_TYPE_OPTIONS}
          placeholder="Select Floor"
          setValue={() => {}}
          value=""
          showAddFloorButton={true}
          onAddFloor={() => setOpenModal(true)}
          triggerClassName="bg-white  h-7! border-none cursor-pointer w-full xl:max-w-24 2xl:max-w-full"
        />
      </div>
      <AddFloorModal openModal={openModal} setOpenModal={setOpenModal} />
    </div>
  );
};

export default SpaceItem;
