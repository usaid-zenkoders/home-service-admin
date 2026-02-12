import { FC } from "react";
import DynamicModal, { DynamicModalProps } from "./dynamic-modal";
import DiscardDiv from "../discard-div";

const DiscardModal: FC<DynamicModalProps> = ({ ...props }) => {
  return (
    <DynamicModal
      openModal={props.openModal}
      setOpenModal={props.setOpenModal}
      className={`${props.className} min-w-2/6`}
      showCancelIcon={props.showCancelIcon}
    >
      <DiscardDiv
        title={props.title}
        subText={props.subText}
        confirmBtnText={props.confirmBtnText}
        setOpenModal={props.setOpenModal}
        isPending={props.isPending}
        onClick={async () => {
          await props.onClick?.();
          props.setOpenModal(false);
        }}
        icon={props.icon}
        cancelBtnText={props.cancelBtnText}
        dynamicText={props.dynamicText}
        btnClassName={props.btnClassName}
      />
    </DynamicModal>
  );
};

export default DiscardModal;
