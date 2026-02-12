import DiscardModal from "@/src/components/common/modals/discard-modal";
import { BasicModalProps } from "@/src/types/interfaces/common";

const DeleteItemModal = ({ openModal, setOpenModal }: BasicModalProps) => {
  return (
    <DiscardModal
      openModal={openModal}
      setOpenModal={setOpenModal}
      title="Delete Item"
      subText="Are you sure you want to delete this item? All data associated with it will be deleted."
      cancelBtnText="No"
      confirmBtnText="Delete"
      btnClassName="justify-between!"
    ></DiscardModal>
  );
};

export default DeleteItemModal;
