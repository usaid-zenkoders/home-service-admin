"use client";
import { useCreateSingleSpace } from "@/src/app/services/axios/property/spaces/mutations/create-single-space";
import { useGetPropertySpaces } from "@/src/app/services/axios/property/spaces/queries/get-spaces";
import Input from "@/src/components/common/form-components/input.component";
import DynamicModal from "@/src/components/common/modals/dynamic-modal";
import RadioDropdownGroup from "@/src/components/common/radiogroup";
import { Button } from "@/src/components/ui/button";
import { Skeleton } from "@/src/components/ui/skeleton";
import { BasicModalProps } from "@/src/types/interfaces/common";
import { useParams } from "next/navigation";
import { useMemo, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { AddSpaceFormType, CreateType } from "./add-space-modal";

const AddSubSpaceModal = ({ openModal, setOpenModal }: BasicModalProps) => {
  const params = useParams();
  const [selectedSpaceId, setSelectedSpaceId] = useState<string>("");
  const [mode, setMode] = useState<CreateType>("single");

  const { data, isLoading } = useGetPropertySpaces(params.id as string);
  const { mutateAsync, isPending } = useCreateSingleSpace(params.id as string);

  const items = useMemo(() => {
    if (!data?.spaces) return {};

    return data?.spaces.reduce(
      (acc: Record<string, { id: string; name: string }[]>, space) => {
        const floorName = space?.floor?.name ?? "Unknown Floor";

        // Initialize array if floor doesn't exist
        if (!acc[floorName]) {
          acc[floorName] = [];
        }

        acc[floorName].push({ id: space?.id, name: space?.name });

        return acc;
      },
      {} as Record<string, { id: string; name: string }[]>,
    );
  }, [data]);

  const {
    register,
    formState: { errors },
    reset,
    handleSubmit,
  } = useForm<AddSpaceFormType>({
    defaultValues: {
      name: "",
      floorId: "",
      parentSpaceId: "",
    },
    mode: "onBlur",
  });

  const onSubmit: SubmitHandler<AddSpaceFormType> = async (formData) => {
    try {
      const parent = data?.spaces?.find(
        (space) => space.id === selectedSpaceId,
      );

      await mutateAsync({
        floorId: parent?.floorId as string,
        parentSpaceId: parent?.id,
        name: formData.name,
      });
      reset();
      setOpenModal(false);
    } catch (error) {
      console.log("Create Sub Space Error", error);
    }
  };

  const onSubmitAndContinue: SubmitHandler<AddSpaceFormType> = async (
    formData,
  ) => {
    try {
      const parent = data?.spaces?.find(
        (space) => space.id === selectedSpaceId,
      );

      await mutateAsync({
        floorId: parent?.floorId as string,
        parentSpaceId: parent?.id,
        name: formData.name,
      });
      reset();
    } catch (error) {
      console.log("Create SubSpace Error", error);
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
      title="Add Sub Space"
      showCancelIcon={true}
      className="sm:min-h-[95dvh] left-[50%] sm:left-[65%] xl:left-[82%]"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <Input
          label="Space"
          registration={register("name", {
            required: "Sub Space Name is required",
            minLength: {
              message: "Sub Space Name must be atleast 4 characters long",
              value: 4,
            },
            maxLength: {
              message: "Sub Space Name must not exceed 100 characters",
              value: 100,
            },
          })}
          isRequired={true}
          placeholder="Enter Sub-Space Name"
          className="py-6"
          error={errors?.name?.message}
        />
        {isLoading ? (
          <Skeleton className="w-full h-32 sm:h-36 md:h-60 lg:h-120 " />
        ) : data?.spaces?.length === 0 ? (
          <h1>No Space Found</h1>
        ) : (
          <RadioDropdownGroup
            data={items}
            onChange={(id) => setSelectedSpaceId(id)}
            value={selectedSpaceId}
            label="Select the space where this Sub-Space belongs?"
          />
        )}
        <div className="flex justify-between gap-6 mt-2  max-h-[50dvh] items-end">
          <Button
            className="bg-secondary-light  flex-1 text-primary font-medium  hover:bg-secondary-light/70"
            onClick={handleSaveAndAddSpace}
            type="button"
            isLoading={mode === "multi" && isPending}
            disabled={!selectedSpaceId || (mode === "single" && isPending)}
          >
            Save & Add Space
          </Button>
          <Button
            className=" flex-1  font-medium"
            isLoading={mode === "single" && isPending}
            disabled={!selectedSpaceId || (mode === "multi" && isPending)}
          >
            Save
          </Button>
        </div>
      </form>
    </DynamicModal>
  );
};

export default AddSubSpaceModal;
