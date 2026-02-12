export interface ChildrenProps {
  children: React.ReactNode;
}

export interface BasicModalProps {
  openModal: boolean;
  setOpenModal: React.Dispatch<React.SetStateAction<boolean>>;
}

export type NumberOrNull = number | null;
export type StringOrNull = string | null;

export type PaginationParams = {
  search?: string;
  skip: number;
  take: number;
};
export interface PaginationMeta {
  skip: number;
  take: number;
  total: number;
}

export interface SuccessResponse {
  message: string;
  success: string;
}

export interface BreadCrumbsData {
  propertyName: string;
  propertySpaceName: string;
  propertyFloorName: string | null;
  propertyFloorId: string | null;
  propertyItemName: string | null;
}
