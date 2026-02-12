import { PropertyResourceType } from "@/src/app/(dashboard)/properties/[id]/spaces/[spaceId]/views/space-details";
import {
  UpdateSpaceType,
  useUpdateSpace,
} from "@/src/app/services/axios/property/spaces/mutations/update-space";
import Input from "@/src/components/common/form-components/input.component";
import DynamicModal from "@/src/components/common/modals/dynamic-modal";
import { Button } from "@/src/components/ui/button";
import { BasicModalProps } from "@/src/types/interfaces/common";
import { IPropertySpace } from "@/src/types/interfaces/space";
import { useParams } from "next/navigation";
import { useEffect } from "react";
import { SubmitHandler, useForm } from "react-hook-form";

const RenameSpaceModal = ({
  openModal,
  setOpenModal,
  type,
  spaceDetails,
  handleMutationSuccess,
}: BasicModalProps & {
  type: PropertyResourceType;
  spaceDetails: Partial<IPropertySpace> | null;
  handleMutationSuccess: () => void;
}) => {
  const params = useParams();
  const propertyId = params.id as string;
  const {
    register,
    formState: { errors },
    reset,
    handleSubmit,
  } = useForm<UpdateSpaceType>({
    defaultValues: {
      name: spaceDetails?.name,
    },
    mode: "onBlur",
  });

  useEffect(() => {
    if (spaceDetails) {
      reset({
        name: spaceDetails.name,
      });
    }
  }, [spaceDetails, reset]);

  const { mutateAsync, isPending } = useUpdateSpace(type);
  const onSubmit: SubmitHandler<UpdateSpaceType> = async (data) => {
    try {
      const spaceId = spaceDetails?.id as string;
      await mutateAsync({
        propertyId,
        spaceId,
        payload: data,
      });
      reset({ name: "" });
      setOpenModal(false);
      handleMutationSuccess();
    } catch (error) {
      console.log("Update Space Error", error);
    }
  };

  return (
    <DynamicModal
      openModal={openModal}
      setOpenModal={setOpenModal}
      title="Rename"
      showCancelIcon={true}
      preventAutoClosing={true}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2">
        <Input
          label="Space"
          isRequired={true}
          placeholder="Enter Space Name"
          registration={register("name", {
            required: "Space Name is required",
            minLength: {
              message: "Space Name must be atleast 4 characters long",
              value: 4,
            },
            maxLength: {
              message: "Space Name must not exceed 100 characters",
              value: 100,
            },
          })}
          className="py-6"
          error={errors?.name?.message}
        />{" "}
        <Button className="py-5! mt-2" isLoading={isPending}>
          Save
        </Button>
      </form>
    </DynamicModal>
  );
};

export default RenameSpaceModal;
