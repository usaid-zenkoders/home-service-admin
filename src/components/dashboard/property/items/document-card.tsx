import { Button } from "@/src/components/ui/button";
import { EllipsisVertical } from "lucide-react";
import pdfIcon from "@/public/assets/icons/pdf.svg";
import Image from "next/image";
import trash from "@/public/assets/icons/trash.svg";
import pencil from "@/public/assets/icons/pencil.svg";
import Dropdown from "@/src/components/common/dropdown-menu";
import { useState } from "react";
import DeleteDocumentModal from "./delete-document-modal";

export const DocumentCard = () => {
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  return (
    <div className="flex gap-4 items-center py-4 border-b cursor-pointer ">
      <Image src={pdfIcon} alt="Item Image" width={34} height={34} />
      <div className="flex flex-col gap-1 w-full ">
        <div className="flex justify-between items-center">
          <div className="flex flex-col gap-1">
            <h1 className="text-sm sm:text-base">{"Installation.pdf"}</h1>
            <p className="text-grey-dark text-sm sm:text-base">
              {"Dec 15,2024"}
            </p>
          </div>
          <div className="flex gap-4 items-center">
            <Button className=" bg-[#F6F6F6] text-black py-2! hover:bg-[#F6F6F6]/80 rounded-lg">
              Invoice
            </Button>
            <Dropdown
              trigger={<EllipsisVertical />}
              items={[
                { title: "Edit", icon: pencil },
                {
                  title: "Delete Document",
                  icon: trash,
                  onClick: () => setOpenDeleteModal(true),
                },
              ]}
              otherStyles="w-39"
            />
          </div>
        </div>
      </div>
      <DeleteDocumentModal
        openModal={openDeleteModal}
        setOpenModal={setOpenDeleteModal}
      />
    </div>
  );
};
