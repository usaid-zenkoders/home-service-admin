import { BasicModalProps } from "@/src/types/interfaces/common";
import DiscardModal from "../../common/modals/discard-modal";
import { useDeleteProperty } from "@/src/app/services/axios/property/mutations/delete-property";
import { useParams, useRouter } from "next/navigation";
import { ROUTES } from "@/src/types/constants/routes";

const DeletePropertyModal = ({ openModal, setOpenModal }: BasicModalProps) => {
  const params = useParams();
  const router = useRouter();
  const { mutateAsync, isPending } = useDeleteProperty(params.id as string);

  const onClick = async () => {
    await mutateAsync(null);
    if (!isPending) {
      setOpenModal(false);
      router.push("/" + ROUTES.PROPERTY.PROPERTIES);
    }
  };
  return (
    <DiscardModal
      openModal={openModal}
      setOpenModal={setOpenModal}
      title="Delete Property"
      subText="This action will permanently remove the property"
      cancelBtnText="Cancel"
      confirmBtnText="Delete Property"
      showCancelIcon={true}
      isPending={isPending}
      onClick={onClick}
    />
  );
};

export default DeletePropertyModal;
