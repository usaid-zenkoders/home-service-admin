import propertyIcon from "@/public/assets/icons/property-card-icon.svg";
import areaIcon from "@/public/assets/icons/area.svg";
import locationPin from "@/public/assets/icons/location-pin.svg";
import houseIcon from "@/public/assets/icons/house.svg";
import dummyAvatar from "@/public/assets/icons/dummy-avatar.svg";
import redirectIcon from "@/public/assets/icons/export.svg";
import Image from "next/image";
import { Button, LinkButton } from "../../ui/button";
import { ROUTES } from "@/src/types/constants/routes";
import { TextWithIcon } from "./icon-text";
import { IProperty } from "@/src/types/interfaces/property";

interface PropertyCardProps {
  property: IProperty;
}
const PropertyCard = ({ property }: PropertyCardProps) => {
  const { address, squareFootage, name, type, matterportLink } = property;
  return (
    <div className="rounded-2xl flex flex-col gap-4 border border-gray-200 p-4">
      <div className="flex gap-2 items-center">
        <Image src={propertyIcon} alt="Property Icon" />
        <div className="flex flex-col ">
          <h1 className="font-semibold text-base sm:text-lg">
            {name ?? "Vail Residence"}
          </h1>
          <TextWithIcon
            className="text-light-gray"
            icon={locationPin}
            text={address}
            defaultText={"123 Alpine Drive, Vail, CO 81657"}
            isLocation={true}
          />
        </div>
      </div>
      <div className="flex gap-1 justify-between px-0 sm:px-4 overflow-hidden">
        <TextWithIcon
          icon={areaIcon}
          text={`${squareFootage?.toString()} SQ FT`}
          defaultText={"4,184 SQ FT"}
        />
        <TextWithIcon icon={houseIcon} text={type} defaultText={"Bungalow"} />
        <TextWithIcon
          profile={dummyAvatar}
          text={address}
          defaultText={"Usaid Asif"}
        />
      </div>
      <div className="flex gap-4 sm:gap-6 mt-2 justify-between">
        <a
          href={matterportLink || "#"} // fallback to "#" if no link
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1"
          onClick={(e) => {
            if (!matterportLink) e.preventDefault(); // prevent routing if no link
          }}
        >
          <Button
            disabled={!matterportLink} // disables the button visually & semantically
            className="font-semibold bg-gray-100 hover:bg-gray-100 flex-1 py-4 sm:py-5 px-5 sm:px-4 text-[rgba(37, 41, 42, 1)] text-base!"
          >
            Visit Link
            <Image src={redirectIcon} alt="Redirect Icon" />
          </Button>
        </a>

        <LinkButton
          className="flex-1 py-4! sm:py-5!  text-[13px]  text-base! font-semibold"
          href={ROUTES.DASHBOARD.PROPERTY_DETAILS(property.id)}
          onClick={() => localStorage.setItem("propertyName", property.name)}
        >
          View Details
        </LinkButton>
      </div>
    </div>
  );
};

export default PropertyCard;
