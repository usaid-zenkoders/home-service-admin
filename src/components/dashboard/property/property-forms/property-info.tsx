import { BasicDropdown } from "@/src/components/common/dropdown";
import { PROPERTY_TYPE_OPTIONS } from "@/src/types/constants/property";
import Input from "@/src/components/common/form-components/input.component";
import { Controller } from "react-hook-form";
import { AddPropertyCommonProps } from "@/src/types/interfaces/property";

export const PropertyInformation = ({
  register,
  setValue,
  watch,
  errors,
  control,
}: AddPropertyCommonProps) => {
  const selectedType = watch("type");

  return (
    <>
      <h1 className="text-xl text-light-gray">Property Information</h1>

      {/* Property Name */}
      <Input
        label="Property Name"
        registration={register("name", {
          required: "Property Name is required",
          minLength: {
            value: 4,
            message: "Property Name should be at least 4 characters long",
          },
          maxLength: {
            value: 100,
            message: "Property Name should not exceed 100 characters",
          },
        })}
        placeholder="eg., Sunset Villa"
        isRequired={true}
        error={errors?.name?.message}
      />

      {/* Property Type */}
      <Controller
        name="type"
        control={control}
        rules={{ required: "Property type is required" }}
        render={({ field }) => (
          <BasicDropdown
            label="Property Type"
            required={true}
            options={PROPERTY_TYPE_OPTIONS}
            placeholder="Select Type"
            isLoading={false}
            setValue={setValue}
            fieldName={"type"}
            value={field.value}
            error={errors?.type?.message}
          />
        )}
      />

      {/* Other Type (only when OTHER selected) */}
      {selectedType === "Other" && (
        <Input
          label="Other"
          registration={register("otherType", {
            required: "Other property type is required when type is OTHER",
            minLength: {
              value: 4,
              message:
                "Other property type should be at least 4 characters long",
            },
            maxLength: {
              value: 100,
              message: "Other property type should not exceed 100 characters",
            },
          })}
          placeholder="eg., Cottage"
          isRequired={true}
          required={true}
          error={errors?.otherType?.message}
        />
      )}

      {/* Matterport Link */}
      <Input
        label="Matterport Link"
        registration={register("matterportLink", {
          pattern: {
            value: /^(https?:\/\/(?:www\.)?[^\s/$.?#].[^\s]*)$/i,
            message: "Matterport link must be a valid URL",
          },
        })}
        placeholder="https://my.matterport.com/show/?m=abcd123"
        isRequired={false}
        isLink={true}
        error={errors?.matterportLink?.message}
      />

      {/* Square Footage */}
      <Input
        label="Square Footage"
        registration={register("squareFootage", {
          required: "Square footage is required",
          valueAsNumber: true,
          validate: (value) =>
            (value && !isNaN(value)) || "Square footage must be a number",
        })}
        placeholder="eg., 1200"
        isRequired={true}
        className="space-y-2"
        error={errors?.squareFootage?.message}
      />
    </>
  );
};
