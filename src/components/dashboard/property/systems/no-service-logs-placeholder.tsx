import Image from "next/image";
import noServiceLog from "@/public/assets/icons/document-text.svg";

const NoServiceLogsPlaceholder = () => {
  return (
    <div className="w-full  flex items-center justify-center px-4 sm:px-6 h-[40dvh]">
      <div className="w-full  flex flex-col gap-6  items-center justify-center rounded-xl">
        <Image src={noServiceLog} alt="No Property" className="w-20" />
        <h1 className="text-2xl font-semibold">No service logs added yet</h1>
      </div>
    </div>
  );
};

export default NoServiceLogsPlaceholder;
