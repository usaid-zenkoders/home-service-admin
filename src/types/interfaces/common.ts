export interface ChildrenProps {
  children: React.ReactNode;
}

export interface BasicModalProps {
  openModal: boolean;
  setOpenModal: React.Dispatch<React.SetStateAction<boolean>>;
}
