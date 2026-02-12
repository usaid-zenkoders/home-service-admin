import Image from "next/image";
import noAccess from "@/public/assets/icons/share.svg";
import { Button } from "../../../ui/button";
const NoAccessPlaceholder = () => {
  return (
    <div className="w-full  flex items-center justify-center px-4 sm:px-6 h-[40dvh]">
      <div className="w-full  flex flex-col gap-6  items-center justify-center rounded-xl">
        <Image src={noAccess} alt="No Property" className="w-20" />
        <h1 className="text-2xl font-semibold">No Shared Access Yet</h1>
        <Button className="rounded-lg py-5!">Share Property Access</Button>
      </div>
    </div>
  );
};

export default NoAccessPlaceholder;
