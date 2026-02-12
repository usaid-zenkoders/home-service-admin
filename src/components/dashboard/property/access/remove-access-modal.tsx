import DiscardModal from "@/src/components/common/modals/discard-modal";
import { BasicModalProps } from "@/src/types/interfaces/common";

const RemoveAccessModal = ({ openModal, setOpenModal }: BasicModalProps) => {
  return (
    <DiscardModal
      openModal={openModal}
      setOpenModal={setOpenModal}
      cancelBtnText="Cancel"
      confirmBtnText="Remove"
      title="Remove Access"
      subText="This will remove John Doe access to your property"
      dynamicText="John Doe"
    ></DiscardModal>
  );
};

export default RemoveAccessModal;
