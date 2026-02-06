import Image from "next/image";
import noProperty from "@/public/assets/icons/no-property.svg";
import { Button } from "../../ui/button";
import { PlusIcon } from "lucide-react";
const NoPropertyPlaceholder = () => {
  return (
    <div className="w-full min-h-screen flex items-center justify-center px-4 sm:px-6">
      <div className="w-full bg-secondary-light flex flex-col gap-4 py-10 items-center justify-center rounded-xl">
        <Image src={noProperty} alt="No Property" className="w-20" />

        <div className="flex flex-col items-center gap-2 text-center">
          <h1 className="text-2xl font-semibold">No Property Added</h1>
          <p className="text-lg text-light-gray">No Property Added</p>
        </div>

        <Button className="rounded-xl" iconBefore={<PlusIcon />}>
          Add Property
        </Button>
      </div>
    </div>
  );
};

export default NoPropertyPlaceholder;
