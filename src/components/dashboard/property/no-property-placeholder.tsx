import Image from "next/image";
import noProperty from "@/public/assets/icons/no-property.svg";
import { Button } from "../../ui/button";
import { PlusIcon } from "lucide-react";

interface NoPropertyPlaceholderProps {
  isSearch?: boolean;
  onAddProperty?: () => void;
}

const NoPropertyPlaceholder = ({
  isSearch = false,
  onAddProperty,
}: NoPropertyPlaceholderProps) => {
  return (
    <div
      className={`w-full ${isSearch ? "min-h-[50dvh]" : "min-h-screen"} flex items-center justify-center px-4 sm:px-6`}
    >
      {" "}
      <div className="w-full bg-secondary-light flex flex-col gap-4 py-10 items-center justify-center rounded-xl">
        <Image src={noProperty} alt="No Property" className="w-20 h-20" />

        <div className="flex flex-col items-center gap-2 text-center">
          <h1 className="text-2xl font-semibold">
            {isSearch ? "No Results Found" : "No Property Added"}
          </h1>
          <p className="text-lg text-light-gray">
            {isSearch
              ? "Try adjusting your search or filter to find what you're looking for."
              : "Start by adding a new property to manage."}
          </p>
        </div>

        {!isSearch && (
          <Button
            className="rounded-xl mt-4"
            iconBefore={<PlusIcon />}
            onClick={onAddProperty}
          >
            Add Property
          </Button>
        )}
      </div>
    </div>
  );
};

export default NoPropertyPlaceholder;
