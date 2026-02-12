"use client";
import { useCreateSingleSpace } from "@/src/app/services/axios/property/spaces/mutations/create-single-space";
import { BasicDropdown } from "@/src/components/common/dropdown";
import Input from "@/src/components/common/form-components/input.component";
import { Button } from "@/src/components/ui/button";
import { useFloorOptions } from "@/src/hooks/use-floor-options";
import { useParams } from "next/navigation";
import { useForm, SubmitHandler, Controller } from "react-hook-form";
import { AddSpaceFormType } from "./add-space-modal";

const AddSpace = () => {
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
    } catch (error) {
      console.log("Create Property Error", error);
    }
  };

  return (
    <div className="flex flex-col gap-6 rounded-xl bg-primary-80 p-6 max-w-80 2xl:max-w-100">
      <div>
        <h1 className="font-medium text-xl">Add Space</h1>
        <p className="text-grey-dark">
          Create a space to keep things structured and easy to manage.
        </p>
      </div>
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
              error={errors?.floorId?.message}
            />
          )}
        />
        <Button className="bg-secondary-light border border-primary text-primary font-medium py-5! hover:bg-secondary-light/70">
          Add Space
        </Button>{" "}
      </form>
    </div>
  );
};

export default AddSpace;
