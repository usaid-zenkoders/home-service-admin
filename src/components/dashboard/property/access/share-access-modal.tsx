import Input from "@/src/components/common/form-components/input.component";
import { LabelComponent } from "@/src/components/common/form-components/label-component";
import DynamicModal from "@/src/components/common/modals/dynamic-modal";
import { Options } from "@/src/components/common/options";
import SingleSelect from "@/src/components/common/single-select-component";
import { Button } from "@/src/components/ui/button";
import {
  ACCESS_ROLES,
  PROPERTY_ACCESS_DURATION,
} from "@/src/types/constants/property/access";
import { BasicModalProps } from "@/src/types/interfaces/common";

const ShareAccessModal = ({ openModal, setOpenModal }: BasicModalProps) => {
  return (
    <DynamicModal
      openModal={openModal}
      setOpenModal={setOpenModal}
      title="Share Property Access"
      showCancelIcon={true}
    >
      <Input
        label="Search name or email "
        isRequired={true}
        placeholder="Search or Enter Email"
      />
      <div className="w-full flex flex-col gap-1.5">
        <LabelComponent isRequired={true} label="Duration" />
        <SingleSelect
          id="duration"
          placeholder="Select"
          value={""}
          className="select-no-scrollbar w-full"
          onChange={() => {}}
          triggerClassName="min-h-11 min-w-36 border"
          items={PROPERTY_ACCESS_DURATION}
          contentClassName="placeholder:opacity-50 text-sm"
        />
      </div>
      <Options isRequired={true} label="Access Type" options={ACCESS_ROLES} />

      <div className="flex justify-between items-center gap-6 mt-2">
        <Button
          className=" font-medium bg-white text-black py-5! hover:bg-white"
          onClick={() => setOpenModal(false)}
        >
          Cancel
        </Button>
        <Button className="  py-5! font-medium">Invite</Button>
      </div>
    </DynamicModal>
  );
};

export default ShareAccessModal;
