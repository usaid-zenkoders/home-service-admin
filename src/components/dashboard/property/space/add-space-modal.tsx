"use client";
import { BasicDropdown } from "@/src/components/common/dropdown";
import Input from "@/src/components/common/form-components/input.component";
import DynamicModal from "@/src/components/common/modals/dynamic-modal";
import { Button } from "@/src/components/ui/button";
import { useFloorOptions } from "@/src/hooks/use-floor-options";
import { BasicModalProps } from "@/src/types/interfaces/common";
import { useParams } from "next/navigation";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import AddFloorModal from "../add-floor-modal";
import { useState } from "react";
import { useCreateSingleSpace } from "@/src/app/services/axios/property/spaces/mutations/create-single-space";

export type AddSpaceFormType = {
  name: string;
  floorId: string;
  parentSpaceId?: string;
};
export type CreateType = "single" | "multi";
const AddSpaceModal = ({ openModal, setOpenModal }: BasicModalProps) => {
  const [openFloorModal, setOpenFloorModal] = useState(false);
  const [mode, setMode] = useState<CreateType>("single");
  const {
    register,
    formState: { errors },
    setValue,
    control,
    reset,
    handleSubmit,
  } = useForm<AddSpaceFormType>({
    defaultValues: {
      name: "",
      floorId: "",
    },
    mode: "onBlur",
  });
  const params = useParams();
  const propertyId = params.id as string;
  const { floorOptions, isLoading } = useFloorOptions(propertyId);

  const { mutateAsync, isPending } = useCreateSingleSpace(propertyId);
  const onSubmit: SubmitHandler<AddSpaceFormType> = async (data) => {
    try {
      await mutateAsync(data);
      reset();
      setOpenModal(false); // close modal
    } catch (error) {
      console.log("Create Property Error", error);
    }
  };

  const onSubmitAndContinue: SubmitHandler<AddSpaceFormType> = async (data) => {
    try {
      await mutateAsync(data);
      reset(); // reset form
      // DO NOT close modal
    } catch (error) {
      console.log("Create Property Error", error);
    }
  };

  const handleSaveAndAddSpace = () => {
    setMode("multi");
    handleSubmit(onSubmitAndContinue)();
  };
  return (
    <DynamicModal
      openModal={openModal}
      setOpenModal={setOpenModal}
      title="Add Space"
      showCancelIcon={true}
      onCancelClick={() => reset()}
      preventAutoClosing={true}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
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
        />

        <Controller
          name="floorId"
          control={control}
          rules={{ required: "Floor is required" }}
          render={({ field }) => (
            <BasicDropdown
              fieldName="floorId"
              isLoading={isLoading}
              label="Floor"
              required={true}
              options={floorOptions ?? []}
              placeholder="Select Floor"
              setValue={setValue}
              value={field.value}
              triggerClassName="bg-white py-6!"
              showAddFloorButton={true}
              error={errors?.floorId?.message}
              onAddFloor={() => setOpenFloorModal(true)}
            />
          )}
        />
        <div className="flex justify-between gap-6 mt-2">
          <Button
            className="bg-secondary-light  flex-1 text-primary font-medium  hover:bg-secondary-light/70"
            onClick={handleSaveAndAddSpace}
            type="button"
            isLoading={mode === "multi" && isPending}
            disabled={mode === "single" && isPending}
          >
            Save & Add Space
          </Button>
          <Button
            className=" flex-1  font-medium"
            isLoading={mode === "single" && isPending}
            disabled={mode === "multi" && isPending}
          >
            Save
          </Button>
        </div>
      </form>
      <AddFloorModal
        openModal={openFloorModal}
        setOpenModal={setOpenFloorModal}
      />
    </DynamicModal>
  );
};

export default AddSpaceModal;
