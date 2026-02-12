import { BasicModalProps } from "@/src/types/interfaces/common";
import DynamicModal from "../../common/modals/dynamic-modal";
import Input from "../../common/form-components/input.component";
import { Button } from "../../ui/button";
import { SubmitHandler, useForm } from "react-hook-form";
import { useAddPropertyFloor } from "@/src/app/services/axios/property/mutations/add-floor";
import { useParams } from "next/navigation";

export type AddFloorType = {
  name: string;
};
const AddFloorModal = ({ openModal, setOpenModal }: BasicModalProps) => {
  const params = useParams();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AddFloorType>({
    defaultValues: {
      name: "",
    },
    mode: "onBlur",
  });

  const { mutateAsync, isPending } = useAddPropertyFloor(params.id as string);
  const onSubmit: SubmitHandler<AddFloorType> = async (data) => {
    await mutateAsync(data);
    setOpenModal(false);
  };
  return (
    <DynamicModal
      openModal={openModal}
      setOpenModal={setOpenModal}
      title="Add Floor"
      showCancelIcon={true}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <Input
          label="Floor"
          isRequired={true}
          registration={register("name", {
            required: "Floor name is required",
            minLength: {
              value: 2,
              message: "Floor name should be at least 2 characters long",
            },
            maxLength: {
              value: 50,
              message: "Floor name should not exceed 50 characters",
            },
          })}
          error={errors?.name?.message}
        />

        <Button className="font-medium" isLoading={isPending}>
          Save
        </Button>
      </form>
    </DynamicModal>
  );
};
export default AddFloorModal;
