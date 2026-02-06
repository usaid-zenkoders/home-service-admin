import { DiscardModalProps } from '@/common/types/interfaces/common';
import { FC } from 'react';
import DiscardDiv from '../common/discard-div';
import DynamicModal from './dynamic-modal';

const DiscardModal: FC<DiscardModalProps> = ({ ...props }) => {
  return (
    <DynamicModal
      openModal={props.openModal}
      setOpenModal={props.setOpenModal}
      className={`${props.className} min-w-2/6`}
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
      />
    </DynamicModal>
  );
};

export default DiscardModal;
