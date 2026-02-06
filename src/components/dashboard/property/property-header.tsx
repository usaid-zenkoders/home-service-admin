import React from "react";
import propertyPlaceholder from "@/public/assets/icons/property-header-vector.svg";
import Image from "next/image";
import propertyIcon from "@/public/assets/icons/property-card-icon.svg";
import { TextWithIcon } from "./icon-text";
import areaIcon from "@/public/assets/icons/area.svg";
import locationPin from "@/public/assets/icons/location-pin.svg";
import houseIcon from "@/public/assets/icons/house.svg";
import redirectIcon from "@/public/assets/icons/export.svg";

import { Button } from "../../ui/button";
const PropertyHeader = () => {
  return (
    <div className="mt-14 h-86 border border-gray-200 rounded-2xl overflow-hidden">
      <div className="relative h-60">
        <Image
          src={propertyPlaceholder}
          alt="Property Placeholder"
          fill
          className="object-cover"
        />

        <div className="absolute top-48 left-0 w-full flex flex-col">
          <div className="bg-white/70 backdrop-blur-2xl p-6 flex  gap-4 items-center">
            <div className="flex flex-col gap-4 w-full">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 ">
                  <Image src={propertyIcon} alt="Property Icon" width={60} />

                  <div className="flex flex-col gap-1">
                    <h1 className="font-semibold text-base sm:text-xl">
                      Vail Residence
                    </h1>

                    <TextWithIcon
                      className="text-gray-600"
                      icon={locationPin}
                      text="123 Alpine Drive, Vail, CO 81657"
                      defaultText="123 Alpine Drive, Vail, CO 81657"
                    />
                  </div>
                </div>
                <a href={""} target="_blank" className="">
                  <Button className="font-semibold  bg-white  hover:bg-white  py-5! text-[rgba(37, 41, 42, 1)] text-base! ">
                    Visit Link
                    <Image src={redirectIcon} alt="Redirect Icon" />
                  </Button>
                </a>
              </div>

              <div className="flex gap-4 overflow-hidden">
                <TextWithIcon
                  icon={areaIcon}
                  text={"4,184 SQ FT"}
                  defaultText={"4,184 SQ FT"}
                />
                <TextWithIcon
                  icon={houseIcon}
                  text={"Bungalow"}
                  defaultText={"Bungalow"}
                />
                <Button className="py-4! h-7! text-[13px]! sm:text-base! rounded-lg  ">
                  Assign to
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyHeader;
