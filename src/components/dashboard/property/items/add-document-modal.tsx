import DynamicModal from "@/src/components/common/modals/dynamic-modal";
import { BasicModalProps } from "@/src/types/interfaces/common";
import Image from "next/image";
import pdf from "@/public/assets/icons/pdf.svg";
import trash from "@/public/assets/icons/trash.svg";
import cloudUpload from "@/public/assets/icons/cloud-upload.svg";
import SingleSelect from "@/src/components/common/single-select-component";
import { LabelComponent } from "@/src/components/common/form-components/label-component";
import { DOCUMENT_TYPE_OPTIONS } from "@/src/types/constants/property/items";
import { Button } from "@/src/components/ui/button";

const AddDocumentModal = ({ openModal, setOpenModal }: BasicModalProps) => {
  return (
    <DynamicModal
      title="Add Document"
      openModal={openModal}
      setOpenModal={setOpenModal}
      showCancelIcon={true}
    >
      <div className="flex flex-col gap-4">
        <div className="flex gap-3 items-center bg-secondary-light rounded-md border ">
          <div className="flex justify-between items-center gap-4 w-full">
            <div className="flex items-center  gap-2">
              <div className="flex shrink-0 bg-white  p-4 rounded-l-md">
                <Image src={pdf} alt="Pdf" className=" h-full shrink-0" />
              </div>
              <h1 className="">Installation.pdf</h1>
            </div>
            <Image
              src={trash}
              alt="Pdf"
              width={24}
              className="w-10 pr-4 cursor-pointer"
            />
          </div>
        </div>
        <div className="w-full flex flex-col gap-1.5">
          <LabelComponent isRequired={true} label="Document Type" />
          <SingleSelect
            id="duration"
            placeholder="Select"
            value={""}
            className="select-no-scrollbar w-full"
            onChange={() => {}}
            triggerClassName="min-h-11 min-w-36 border"
            items={DOCUMENT_TYPE_OPTIONS}
            contentClassName="placeholder:opacity-50 text-sm"
          />
        </div>
        <div className="border-t pt-4">
          <Button className="max-w-fit bg-secondary-light text-primary py-4! rounded-2xl text-sm! hover:bg-secondary-light/70 ">
            <Image src={cloudUpload} alt="Pdf" width={20} />
            Add Another Document
          </Button>
        </div>

        <div className="flex justify-between gap-6   mt-2">
          <Button className="border border-gray-200 font-medium bg-white text-black py-5! hover:bg-white">
            Cancel
          </Button>
          <Button className=" font-medium">Save</Button>
        </div>
      </div>
    </DynamicModal>
  );
};

export default AddDocumentModal;
