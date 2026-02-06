import Image from "next/image";
import noProperty from "@/public/assets/icons/no-space.svg";
import { Button } from "../../../ui/button";
import { ArrowRight } from "lucide-react";
const NoSpacePlaceholder = () => {
  return (
    <div className="w-full  flex  justify-center ">
      <div className="w-full bg-secondary-light flex flex-col gap-4 py-10 items-center justify-center rounded-xl">
        <Image src={noProperty} alt="No Property" className="w-20" />

        <div className="flex flex-col items-center gap-2 text-center">
          <h1 className="text-xl font-semibold">Setup Home</h1>
          <p className="text-grey-dark max-w-110">
            Create spaces, organize them, and add items to make your space
            functional & personalized.
          </p>
        </div>

        <Button className="rounded-xl py-5! text-base!">
          Let&apos;s Start Setup
          <ArrowRight className="mt-1" />
        </Button>
      </div>
    </div>
  );
};

export default NoSpacePlaceholder;
