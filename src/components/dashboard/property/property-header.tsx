import { Dispatch, SetStateAction, useState } from "react";
import propertyPlaceholder from "@/public/assets/icons/property-header-vector.svg";
import Image from "next/image";
import propertyIcon from "@/public/assets/icons/property-card-icon.svg";
import { TextWithIcon } from "./icon-text";
import areaIcon from "@/public/assets/icons/area.svg";
import locationPin from "@/public/assets/icons/location-pin.svg";
import houseIcon from "@/public/assets/icons/house.svg";
import redirectIcon from "@/public/assets/icons/export.svg";
import trash from "@/public/assets/icons/trash.svg";
import pencil from "@/public/assets/icons/pencil.svg";
import dots from "@/public/assets/icons/dots.svg";
import { Button } from "../../ui/button";
import Dropdown from "../../common/dropdown-menu";
import { Skeleton } from "../../ui/skeleton";
import { IProperty } from "@/src/types/interfaces/property";
import AddProperyModal from "./add-property-modal";

interface PropertyHeaderProps {
  onDelete?: () => void;
  setOpenAssignModal: Dispatch<SetStateAction<boolean>>;
  isLoading: boolean;
  property: IProperty;
}
const PropertyHeader = ({
  onDelete,
  setOpenAssignModal,
  isLoading,
  property,
}: PropertyHeaderProps) => {
  const [openEditModal, setOpenEditModal] = useState(false);
  return (
    <div className="mt-6 sm:mt-14 h-86 border border-gray-200 rounded-2xl overflow-hidden">
      {isLoading ? (
        <Skeleton className="animate-pulse bg-gray-100 rounded-lg h-full w-full" />
      ) : (
        <div className="relative h-60">
          <Image
            src={propertyPlaceholder}
            alt="Property Placeholder"
            fill
            className="object-cover"
          />

          <div className="absolute right-3 top-3">
            <Dropdown
              trigger={
                <Image
                  src={dots}
                  alt="Info"
                  className="object-cover cursor-pointer"
                />
              }
              items={[
                {
                  title: "Edit",
                  icon: pencil,
                  onClick: () => setOpenEditModal(true),
                },
                { title: "Delete", icon: trash, onClick: onDelete },
              ]}
              otherStyles="w-26"
            />
          </div>
          <div className="absolute top-48 left-0 w-full flex flex-col">
            <div className="bg-white/70 backdrop-blur-md sm:backdrop-blur-none lg:backdrop-blur-2xl p-6 flex  gap-4 items-center">
              <div className="flex flex-col gap-4 w-full">
                <div className="flex items-center justify-between ">
                  <div className="flex items-center gap-3 ">
                    <Image src={propertyIcon} alt="Property Icon" width={60} />

                    <div className="flex flex-col gap-1">
                      <h1 className="font-semibold text-base sm:text-xl">
                        {property.name}
                      </h1>

                      <TextWithIcon
                        className="text-gray-600 max-w-20 sm:max-w-full "
                        icon={locationPin}
                        text={property.address}
                        isLocation={true}
                        defaultText="123 Alpine Drive, Vail, CO 81657"
                      />
                    </div>
                  </div>
                  <div>
                    <a
                      href={property.matterportLink || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-1"
                      onClick={(e) => {
                        if (!property.matterportLink) e.preventDefault();
                      }}
                    >
                      <Button
                        disabled={!property.matterportLink}
                        className="font-semibold  bg-white  hover:bg-white  py-5! text-[rgba(37, 41, 42, 1)] text-base!"
                      >
                        Visit Link
                        <Image src={redirectIcon} alt="Redirect Icon" />
                      </Button>
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 sm:overflow-hidden ">
                  <TextWithIcon
                    icon={areaIcon}
                    text={`${property.squareFootage.toString()} SQ FT`}
                    defaultText={"4,184 SQ FT"}
                  />
                  <TextWithIcon
                    icon={houseIcon}
                    text={property.type}
                    defaultText={"Bungalow"}
                  />
                  <Button
                    className="py-4! h-7! text-[13px]! sm:text-base! rounded-lg "
                    onClick={() => setOpenAssignModal(true)}
                  >
                    Assign to
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      <AddProperyModal
        isEdit={true}
        openModal={openEditModal}
        setOpenModal={setOpenEditModal}
      />
    </div>
  );
};

export default PropertyHeader;
