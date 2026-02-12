import DiscardModal from "@/src/components/common/modals/discard-modal";
import { BasicModalProps } from "@/src/types/interfaces/common";

const DeleteDocumentModal = ({ openModal, setOpenModal }: BasicModalProps) => {
  return (
    <DiscardModal
      openModal={openModal}
      setOpenModal={setOpenModal}
      title="Delete Document"
      subText="Are you sure you want to delete this document?"
      cancelBtnText="No"
      confirmBtnText="Delete"
      btnClassName="justify-between!"
    ></DiscardModal>
  );
};

export default DeleteDocumentModal;
