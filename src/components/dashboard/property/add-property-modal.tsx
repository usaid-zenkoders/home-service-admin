"use client";
import { useCallback, useEffect, useState } from "react";
import DynamicModal from "../../common/modals/dynamic-modal";

import { useForm, SubmitHandler } from "react-hook-form";
import { Button } from "../../ui/button";
import { BasicModalProps } from "@/src/types/interfaces/common";

import { PropertyInformation } from "./property-forms/property-info";
import { PropertyFloors } from "./property-forms/property-floor";
import { PropertyLocation } from "./property-forms/property-location";
import { ADD_PROPERTY_FORM_DEFAULT_VALUES } from "@/src/types/constants/property";
import { AddProperyFormType } from "@/src/types/interfaces/property";
import { useAddProperty } from "@/src/app/services/axios/property/mutations/add-property";
import { useGetPropertyDetails } from "@/src/app/services/axios/property/queries/get-property-details";
import { useParams } from "next/navigation";
import { useEditProperty } from "@/src/app/services/axios/property/mutations/edit-property";

interface AddProperyModalProps extends BasicModalProps {
  isEdit: boolean;
}
const AddProperyModal = ({
  openModal,
  setOpenModal,
  isEdit,
}: AddProperyModalProps) => {
  const params = useParams();
  // States
  const [touchedSubmit, setTouchedSubmit] = useState(false);
  const [currentStep, setCurrentStep] = useState<number>(1);

  const { data } = useGetPropertyDetails(params.id as string, !!params.id);
  console.log(data);
  // Hook Setup
  const {
    register,
    setValue,
    watch,
    control,
    reset,
    handleSubmit,
    trigger,
    formState: { errors },
    setError,
    clearErrors,
  } = useForm<AddProperyFormType>({
    defaultValues: isEdit
      ? { ...data, floors: data?.floors?.map((f) => f.name) }
      : ADD_PROPERTY_FORM_DEFAULT_VALUES,
    mode: "onBlur",
  });

  // Close Modal
  const handleCloseModal = () => {
    reset();
    setCurrentStep(1);
    setTouchedSubmit(false);
    setOpenModal(false);
  };

  const propertyId = params.id as string;
  // Mutation
  const { mutateAsync, isPending } = useAddProperty();
  const { mutateAsync: editProperty, isPending: isEditPropertyPending } =
    useEditProperty(propertyId);

  // Main submit handler
  const onSubmit: SubmitHandler<AddProperyFormType> = async (data) => {
    const payload = {
      ...data,
      floorInput: undefined,
    };
    try {
      if (propertyId) {
        await editProperty(payload);
        handleCloseModal();
      } else {
        await mutateAsync(payload);
        handleCloseModal();
      }
    } catch (error) {
      console.log("Create Property Error", error);
    }
  };

  useEffect(() => {
    if (isEdit && data) {
      reset({
        ...data,
        floors: data?.floors?.map((f) => f.name) || [],
        floorInput: "",
      });
    }
  }, [data, isEdit, reset]);
  // Step Change Functionality
  const handleStepChange = useCallback(async () => {
    let isStepValid = false;

    if (currentStep === 2) {
      const floors = watch("floors");

      // Validate floors array: must have at least 1 floor
      if (floors.length < 1) {
        setTouchedSubmit(true); // mark that user tried to submit
        setError("floorInput", {
          type: "manual",
          message: "At least one floor must be added",
        });
        return; // prevent going to next step
      } else {
        clearErrors("floorInput");
      }

      isStepValid = await trigger(["floors"]);
    } else if (currentStep === 1) {
      isStepValid = await trigger([
        "name",
        "type",
        "otherType",
        "matterportLink",
        "squareFootage",
      ]);
    } else if (currentStep === 3) {
      isStepValid = await trigger(["address", "country", "city", "zipcode"]);
    }

    if (!isStepValid) return;

    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    } else {
      handleSubmit(onSubmit)();
    }
  }, [currentStep, trigger, handleSubmit, watch, setError, clearErrors]);

  return (
    <DynamicModal
      openModal={openModal}
      setOpenModal={() => handleCloseModal()}
      title="Add Property"
      className="min-w-1/3 sm:min-w-2/3 lg:min-w-1/3"
      showBackButton={true}
      stepsLength={3}
      currentStep={currentStep}
      preventAutoClosing={true}
      setCurrentStep={setCurrentStep}
    >
      {currentStep === 1 && (
        <PropertyInformation
          register={register}
          setValue={setValue}
          watch={watch}
          errors={errors}
          control={control}
        />
      )}
      {currentStep === 2 && (
        <PropertyFloors
          register={register}
          watch={watch}
          setValue={setValue}
          errors={errors}
          hasTouched={touchedSubmit}
        />
      )}
      {currentStep === 3 && (
        <PropertyLocation
          register={register}
          watch={watch}
          setValue={setValue}
          control={control}
          errors={errors}
        />
      )}

      <div className="flex gap-2 justify-between mt-4">
        <Button
          className="flex-1 bg-gray-100 text-black hover:bg-gray-100 font-medium"
          onClick={handleCloseModal}
        >
          Cancel
        </Button>

        <Button
          className="flex-1"
          onClick={handleStepChange}
          isLoading={isPending || isEditPropertyPending}
        >
          {currentStep === 3
            ? isEdit
              ? "Save Changes"
              : "Add Property"
            : "Continue"}
        </Button>
      </div>
    </DynamicModal>
  );
};

export default AddProperyModal;
