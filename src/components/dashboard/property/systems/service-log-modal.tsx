import { LabelComponent } from "@/src/components/common/form-components/label-component";
import DynamicModal from "@/src/components/common/modals/dynamic-modal";
import { Item } from "@/src/types/constants/property/systems";
import { BasicModalProps } from "@/src/types/interfaces/common";
import { ChevronRight } from "lucide-react";
import Image from "next/image";
import pdf from "@/public/assets/icons/pdf-icon.svg";

const ServiceLogModal = ({ openModal, setOpenModal }: BasicModalProps) => {
  return (
    <DynamicModal
      openModal={openModal}
      setOpenModal={setOpenModal}
      title="Service Log"
      showCancelIcon={true}
    >
      <div className="flex flex-col  pb-2 gap-6">
        <div className="flex flex-col border-b py-3 gap-2">
          <h1 className="font-medium text-lg">
            Circulator pump service required
          </h1>
          <div className="bg-secondary-light rounded-md border py-1 px-3 max-w-fit">
            <p className="text-foreground-extra-light flex items-center">
              <span className="flex items-center">
                HVAC
                <ChevronRight className="mx-1 text-[#8D9A9B]" size={18} />
              </span>
              <span>Boiler</span>
            </p>
          </div>
          <span className="">13 Dec 2026</span>
        </div>

        <div className="flex flex-col gap-1 border-b pb-3">
          <LabelComponent
            label="Comments"
            isRequired={false}
            className="text-base! text-[#51595A]!"
          />
          <p>
            A built-in shower unit that generates steam, providing a spa-like
            experience with controlled temperature, humidity, and relaxation
            benefits
          </p>
        </div>
        <RenderItems
          items={[
            { id: "1", image: "https://i.pravatar.cc/150?img=1" },
            { id: "2", image: "https://i.pravatar.cc/150?img=2" },
          ]}
        />
        <RenderAttachments />
      </div>
    </DynamicModal>
  );
};

export default ServiceLogModal;

const RenderItems = ({ items }: { items: Item[] }) => (
  <div className="flex flex-col gap-2 border-b pb-3">
    <LabelComponent
      label="Items"
      isRequired={false}
      className="text-base! text-[#51595A]!"
    />
    <div className="grid grid-cols-2 gap-y-4">
      {items.map(({ id, image }, index) => (
        <div className="flex gap-3 items-center" key={index}>
          <Image
            src={image}
            alt="Image"
            width={50}
            height={50}
            className="rounded-lg"
          />
          <h1 className=" underline underline-offset-1">Circulation Pump</h1>
        </div>
      ))}
    </div>
  </div>
);

const RenderAttachments = () => (
  <div className="flex flex-col gap-3 border-b pb-4">
    <LabelComponent
      label="Attachments"
      isRequired={false}
      className="text-base! text-[#51595A]!"
    />
    <div className="flex gap-3 items-center bg-secondary-light rounded-md border max-w-1/2 ">
      <div className="flex shrink-0 bg-white p-4 rounded-l-md">
        <Image src={pdf} alt="Pdf" className=" h-full shrink-0" />
      </div>
      <h1 className="">Circulator Pump</h1>
    </div>
  </div>
);
