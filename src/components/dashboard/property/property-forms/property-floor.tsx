import { Button } from "@/src/components/ui/button";
import Input from "@/src/components/common/form-components/input.component";
import Image from "next/image";
import crossIcon from "@/public/assets/icons/cross.svg";
import { AddPropertyCommonProps } from "@/src/types/interfaces/property";
import toast from "react-hot-toast";

export const PropertyFloors = ({
  register,
  watch,
  setValue,
  errors,
  hasTouched,
}: AddPropertyCommonProps & { hasTouched: boolean }) => {
  const floors = watch("floors") || [];
  const floorInput = watch("floorInput");

  const handleAddFloor = () => {
    const floorExistWithSameName = floors.some((floor) => floor === floorInput);
    if (floorExistWithSameName) {
      toast.error(`Floor with name ${floorInput} already exist`);
      return;
    }
    if (!floorInput || floorInput.trim().length === 0) return;

    setValue("floors", [...floors, floorInput.trim()]);
    setValue("floorInput", "");
  };

  return (
    <>
      <h1 className="text-xl text-light-gray">Define Property Floors</h1>

      {/* Floor Name Input */}
      <div className="flex justify-between items-center gap-3">
        <Input
          label="Floor Name"
          registration={register("floorInput", {
            minLength: {
              value: 2,
              message: "Floor name should be at least 2 characters long",
            },
            maxLength: {
              value: 50,
              message: "Floor name should not exceed 50 characters",
            },
          })}
          placeholder="e.g., Ground Floor"
          isRequired={true}
          error={
            hasTouched && floors.length < 1
              ? errors?.floorInput?.message || "At least one floor is required"
              : ""
          }
        />

        <Button type="button" className="mt-10 py-5!" onClick={handleAddFloor}>
          Add
        </Button>
      </div>

      {/* Floor Chips */}
      {floors.length > 0 && (
        <div className="flex gap-3 flex-wrap">
          {floors.map((floor: string) => (
            <Chips
              key={floor}
              title={floor}
              onDelete={() =>
                setValue(
                  "floors",
                  floors.filter((f: string) => f !== floor),
                )
              }
            />
          ))}
        </div>
      )}

      {/* Optional room counts (only if these exist in your form type) */}
      <div className="flex justify-between gap-2 space-y-2">
        <Input
          label="Bedrooms"
          registration={register("bedroom", {
            required: "Number of bedrooms is required",
            valueAsNumber: true,
            validate: (v) =>
              (v && !isNaN(v)) || "Bedrooms must be a valid number",
          })}
          placeholder="e.g., 3"
          isRequired={true}
          error={errors?.bedroom?.message}
        />

        <Input
          label="Bathrooms"
          registration={register("bathroom", {
            required: "Number of bathrooms is required",
            valueAsNumber: true,
            validate: (v) =>
              (v && !isNaN(v)) || "Bathrooms must be a valid number",
          })}
          placeholder="e.g., 2"
          isRequired={true}
          error={errors?.bathroom?.message}
        />
      </div>
    </>
  );
};

const Chips = ({
  onDelete,
  title,
}: {
  title: string;
  onDelete: () => void;
}) => {
  return (
    <Button
      type="button"
      className="max-w-fit bg-secondary-light text-primary py-2! hover:bg-secondary-light/80"
    >
      {title}
      <Image src={crossIcon} alt="cross" onClick={onDelete} />
    </Button>
  );
};
