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

interface IProperty {
  id?: string;
  name?: string;
  type?: string;
  location?: string;
  area?: string;
  matterportLink?: string;
}

const PropertyCard = ({
  area,
  location,
  matterportLink,
  name,
  type,
}: IProperty) => {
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
            text={location}
            defaultText={"123 Alpine Drive, Vail, CO 81657"}
          />
        </div>
      </div>
      <div className="flex gap-1 justify-between px-0 sm:px-4 overflow-hidden">
        <TextWithIcon icon={areaIcon} text={area} defaultText={"4,184 SQ FT"} />
        <TextWithIcon icon={houseIcon} text={type} defaultText={"Bungalow"} />
        <TextWithIcon
          profile={dummyAvatar}
          text={location}
          defaultText={"Usaid Asif"}
        />
      </div>
      <div className="flex gap-4 sm:gap-6 mt-2 justify-between">
        <a href={matterportLink} target="_blank" className="flex flex-1">
          <Button className="font-semibold  bg-gray-100  hover:bg-gray-100 flex-1 py-5! text-[rgba(37, 41, 42, 1)] text-base! ">
            Visit Link
            <Image src={redirectIcon} alt="Redirect Icon" />
          </Button>
        </a>
        <LinkButton
          className="flex-1 py-5!  text-[13px]  text-base! font-semibold"
          href={ROUTES.DASHBOARD.PROPERTY_DETAILS("dummy")}
        >
          View Details
        </LinkButton>
      </div>
    </div>
  );
};

export default PropertyCard;
