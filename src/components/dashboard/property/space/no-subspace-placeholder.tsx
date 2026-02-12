import Image from "next/image";
import nosubPlace from "@/public/assets/icons/no-subplace.svg";

const NoSubspacePlaceholder = () => {
  return (
    <div className="flex justify-center w-full mt-6">
      <div className="flex flex-col gap-4 items-center">
        <Image src={nosubPlace} alt="No Subplace" />
        <p className="text-lg">No Subspace Added</p>
      </div>
    </div>
  );
};

export default NoSubspacePlaceholder;
