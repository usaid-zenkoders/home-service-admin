"use client";
import { PlusIcon } from "lucide-react";
import Image from "next/image";
import clipIcon from "@/public/assets/icons/clip.svg";
import { Button } from "@/src/components/ui/button";
import { Dispatch, SetStateAction, useState } from "react";
import AddDocumentModal from "./add-document-modal";
import { DocumentCard } from "./document-card";
const ItemDocuments = () => {
  const [openModal, setOpenModal] = useState(false);

  return (
    <div className="flex flex-col border rounded-md p-4 gap-4 max-h-[25dvh] overflow-y-auto">
      {/* <div className="flex flex-col gap-4">
        <h1 className="text-2xl font-medium">Documents</h1>
        <NoDocumentPlaceholder setOpenModal={setOpenModal} />
      </div> */}

      <div className="flex justify-between items-center">
        <h1 className="font-medium text-lg sm:text-xl">Documents</h1>
        <div
          className="flex gap-1 items-center cursor-pointer"
          onClick={() => setOpenModal(true)}
        >
          <PlusIcon className="text-primary w-4 sm:w-5" />
          <p className="text-primary font-medium text-sm sm:text-base">
            Add Document
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 2xl:grid-cols-2 gap-x-4 px-2 ">
        {Array.from({ length: 10 }).map((_, index) => (
          <DocumentCard key={index} />
        ))}
      </div>
      <AddDocumentModal openModal={openModal} setOpenModal={setOpenModal} />
    </div>
  );
};

export default ItemDocuments;

const NoDocumentPlaceholder = ({
  setOpenModal,
}: {
  setOpenModal: Dispatch<SetStateAction<boolean>>;
}) => (
  <div className="w-full flex items-center justify-center  ">
    <div className="w-full bg-secondary-light flex flex-col py-6 gap-2 items-center justify-center rounded-xl">
      <Image src={clipIcon} alt="Item Image" width={40} height={40} />
      <div className="flex flex-col gap-2">
        <h1 className="text-lg font-medium">No Document Added</h1>
        <Button className="py-3!" onClick={() => setOpenModal(true)}>
          <PlusIcon />
          Add Document
        </Button>
      </div>
    </div>
  </div>
);
