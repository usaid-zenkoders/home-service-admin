import { PropertyResourceType } from "@/src/app/(dashboard)/properties/[id]/spaces/[spaceId]/views/space-details";
import { useDeleteSpace } from "@/src/app/services/axios/property/spaces/mutations/delete-space";
import DiscardModal from "@/src/components/common/modals/discard-modal";
import { ROUTES } from "@/src/types/constants/routes";
import { BasicModalProps } from "@/src/types/interfaces/common";
import { useParams, useRouter } from "next/navigation";

const DeleteSpaceModal = ({
  openModal,
  setOpenModal,
  type,
  spaceId,
  handleMutationSuccess,
}: BasicModalProps & {
  type: PropertyResourceType;
  handleMutationSuccess: () => void;
  spaceId: string;
}) => {
  const params = useParams();
  const router = useRouter();
  const title = type === "space" ? "Delete Space" : "Delete Sub Space";
  const subText = `Are you sure you want to delete this ${type}?`;

  const { mutateAsync, isPending } = useDeleteSpace(type);
  const onDelete = async () => {
    await mutateAsync({ propertyId: params.id as string, spaceId });
    if (type == "sub-space") {
      handleMutationSuccess();
      setOpenModal(false);
    } else {
      router.push("/" + ROUTES.DASHBOARD.PROPERTY_DETAILS(params.id as string));
    }
  };

  return (
    <DiscardModal
      openModal={openModal}
      setOpenModal={setOpenModal}
      title={title}
      subText={subText}
      cancelBtnText="Cancel"
      confirmBtnText="Delete"
      showCancelIcon={true}
      isPending={isPending}
      onClick={onDelete}
    ></DiscardModal>
  );
};

export default DeleteSpaceModal;
