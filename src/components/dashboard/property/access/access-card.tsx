import React, { Dispatch, SetStateAction } from "react";
import avatar from "@/public/assets/icons/dummy-avatar.svg";
import clock from "@/public/assets/icons/clock.svg";
import Image from "next/image";
import { Button } from "@/src/components/ui/button";

interface AccessCardProps {
  name: string;
  email: string;
  role: string;
  setOpenRemoveModal: Dispatch<SetStateAction<boolean>>;
}
const AccessCard = ({
  email,
  name,
  role,
  setOpenRemoveModal,
}: AccessCardProps) => {
  return (
    <div className="rounded-lg border-b p-4">
      <div className="flex gap-4 items-center">
        {/* Left Icon */}
        <Image
          src={avatar}
          alt="System Icon"
          width={45}
          height={45}
          className="aspect-square rounded-full"
        />

        {/* Content */}
        <div className="flex justify-between items-center w-full">
          <div className="flex flex-col ">
            <h1 className=" text-lg w-fit">{name}</h1>
            <p className="text-[#8D9A9B] text-sm">{email}</p>
          </div>
          <Button
            className="shrink-0 py-4! bg-white text-red-500 border hover:bg-white"
            onClick={() => setOpenRemoveModal(true)}
          >
            Remove
          </Button>
        </div>
      </div>

      <div className="flex justify-start items-center gap-2  ml-13 mt-2">
        <div className="bg-[#F2F5F6] py-1 px-2 rounded-md">{role}</div>
        <div className="w-1.5 h-1.5 aspect-square rounded-full bg-[#D9D9D9]"></div>
        <div className="flex items-center gap-1">
          <Image
            src={clock}
            alt="Clock Icon"
            width={16}
            height={16}
            className="aspect-square rounded-full"
          />
          <span className="text-[#8D9A9B] text-sm">90 Days</span>
        </div>
      </div>
    </div>
  );
};

export default AccessCard;
