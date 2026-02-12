"use client";
import dummyImage from "@/public/assets/icons/kitchen.png";
import ImageModal from "@/src/components/common/modals/image-modal";
import Image from "next/image";
import { useState } from "react";

const ItemsImageSection = () => {
  const [openModal, setOpenModal] = useState(false);
  return (
    <div className="flex flex-col gap-3 justify-center items-center 2xl:items-start w-full lg:w-fit ">
      <div className="flex">
        <Image
          src={dummyImage}
          alt="Dummy Image"
          width={500}
          height={500}
          className="rounded-md cursor-pointer"
          onClick={() => setOpenModal(true)}
        />
      </div>

      <div className="grid grid-cols-4 gap-6">
        <Image
          src={dummyImage}
          alt="Dummy Image"
          width={100}
          height={100}
          className="rounded-md cursor-pointer"
        />
        <Image
          src={dummyImage}
          alt="Dummy Image"
          width={100}
          height={100}
          className="rounded-md"
        />
        <Image
          src={dummyImage}
          alt="Dummy Image"
          width={100}
          height={100}
          className="rounded-md"
        />
        <Image
          src={dummyImage}
          alt="Dummy Image"
          width={100}
          height={100}
          className="rounded-md"
        />
      </div>
      <ImageModal
        images={[{ alt: "Dummy", url: dummyImage }]}
        initialIndex={0}
        onClose={() => setOpenModal(false)}
        open={openModal}
      />
    </div>
  );
};

export default ItemsImageSection;
