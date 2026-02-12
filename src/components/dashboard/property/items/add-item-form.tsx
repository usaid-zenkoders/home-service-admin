import Input from "@/src/components/common/form-components/input.component";
import { Button } from "@/src/components/ui/button";
import SpaceSelector from "./space-selector";
import UploadCard from "@/src/components/common/media-uploader";
import { InfoIcon } from "lucide-react";

export const AddItemForm = () => {
  return (
    <div className="flex flex-col lg:flex-row gap-6 mt-2">
      {/* LEFT SECTION */}
      <div className="bg-white w-full lg:w-2/3 p-4 rounded-xl">
        <form className="rounded-2xl">
          <div className="flex flex-col gap-6">
            <Input
              label="Item Name"
              isRequired={true}
              placeholder="Enter Item Name"
            />

            <div className="flex flex-col gap-4">
              <h1 className="text-lg md:text-xl font-medium">Upload Images</h1>

              {/* Upload cards */}
              <div className="flex flex-wrap space-y-3  w-full justify-between  items-center  mx-auto sm:mx-0">
                <UploadCard label="Upload the main photo" />
                <UploadCard label="Upload label photo" />
                <UploadCard label="Upload item photo" />
                <UploadCard label="Upload item photo" />
              </div>

              {/* Info box */}
              <div className="p-3 rounded-md bg-secondary-light flex items-start gap-2 mt-2">
                <InfoIcon className="text-primary mt-0.5 shrink-0" />
                <span className="text-[#51595A] text-sm md:text-base">
                  Upload a readable image of the serial/label numbers and
                  product details
                </span>
              </div>
            </div>
          </div>
        </form>
      </div>

      {/* RIGHT SECTION */}
      <div className="bg-white rounded-md p-4 flex flex-col gap-3 w-full lg:w-1/2">
        <h1 className="font-medium text-lg">Select Floor</h1>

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

        <h1 className="font-medium text-lg pt-4">Select Space Or Sub-Space</h1>

        <SpaceSelector className="bg-secondary-light rounded-xl max-h-[53dvh] overflow-y-auto" />
      </div>
    </div>
  );
};
