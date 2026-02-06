"use client";
import { useCallback, useMemo, useState } from "react";
import DynamicModal from "../../common/modals/dynamic-modal";
import Input from "../../common/form-components/input.component";
import { City, Country } from "country-state-city";

import {
  Control,
  Controller,
  useForm,
  UseFormRegister,
  UseFormRegisterReturn,
  UseFormSetValue,
  UseFormWatch,
  useWatch,
} from "react-hook-form";
import { Button } from "../../ui/button";
import { BasicModalProps } from "@/src/types/interfaces/common";
import { BasicDropdown } from "../../common/dropdown";
import { PROPERTY_TYPE_OPTIONS } from "@/src/types/constants/property";
import Image from "next/image";
import crossIcon from "@/public/assets/icons/cross.svg";
import SingleSelect, {
  ISelectItems,
} from "../../common/single-select-component";
import { LabelComponent } from "../../common/form-components/label-component";

type FormValues = {
  name: string;
  type: string;
  matterportLink: string;
  squareFootage: string;
  floors: string[];
  country: string;
  city: string;
  address: string;
  zipCode: string;
};

const AddProperyModal = ({ openModal, setOpenModal }: BasicModalProps) => {
  const [currentStep, setCurrentStep] = useState<number>(1);

  const { register, setValue, watch, control, reset } = useForm<FormValues>({
    defaultValues: {
      name: "",
      type: "",
      matterportLink: "",
      squareFootage: "",
      floors: [],
      address: "",
      city: "",
      country: "",
      zipCode: "",
    },
  });

  const handleStepChange = useCallback(() => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  }, [currentStep]);

  const handleCloseModal = () => {
    reset();
    setCurrentStep(1);
    setOpenModal(false);
  };

  return (
    <DynamicModal
      openModal={openModal}
      setOpenModal={() => setOpenModal(false)}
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
        />
      )}
      {currentStep === 2 && (
        <PropertyFloors register={register} watch={watch} setValue={setValue} />
      )}
      {currentStep === 3 && (
        <PropertyLocation
          register={register}
          watch={watch}
          setValue={setValue}
          control={control}
        />
      )}
      <div className="flex gap-2 justify-between ">
        <Button
          className="flex-1 bg-gray-100 text-black hover:bg-gray-100 font-medium"
          onClick={handleCloseModal}
        >
          Cancel
        </Button>
        <Button className="flex-1" onClick={handleStepChange}>
          {currentStep === 3 ? "Add Property" : "Continue"}
        </Button>
      </div>
    </DynamicModal>
  );
};

export default AddProperyModal;

const PropertyInformation = ({
  register,
  setValue,
  watch,
}: {
  register: UseFormRegister<FormValues>;
  setValue: UseFormSetValue<FormValues>;
  watch: UseFormWatch<FormValues>;
}) => {
  return (
    <>
      <h1 className="text-xl text-light-gray">Property Information</h1>
      <Input
        label="Property Name"
        registration={register("matterportLink", {
          required: "Property Name is required",
        })}
        // error={errors.email?.message}
        placeholder="eg., My House"
        isRequired={true}
      />

      <BasicDropdown
        label="Property Type"
        required={true}
        options={PROPERTY_TYPE_OPTIONS}
        placeholder="Select Type"
        isLoading={false}
        setValue={setValue}
        fieldName={"type"}
        value={watch("type")}
      />

      {watch("type") == "other" && (
        <Input
          label="Other"
          registration={register("name", {
            required: "Property Type is required",
          })}
          // error={errors.email?.message}
          placeholder="eg., Enter Property Type"
          isRequired={true}
        />
      )}
      <Input
        label="Matterport Link"
        registration={register("matterportLink", {
          required: "Property Name is required",
        })}
        // error={errors.email?.message}
        placeholder="Enter Link"
        isRequired={true}
        isLink={true}
      />
      <Input
        label="Square Footage"
        registration={register("squareFootage", {
          required: "Property Name is required",
        })}
        // error={errors.email?.message}
        placeholder="eg., 1200"
        isRequired={true}
        className="space-y-2"
      />
    </>
  );
};
const PropertyFloors = ({
  register,
  watch,
  setValue,
}: {
  register: UseFormRegister<FormValues>;
  watch: UseFormWatch<FormValues>;
  setValue: UseFormSetValue<FormValues>;
}) => {
  const floors = watch("floors");

  console.log("floors", watch("floors"));
  console.log("name", watch("name"));

  const handleAddFloor = () => {
    setValue("floors", [...floors, watch("name")]);
    setValue("name", "");
  };
  return (
    <>
      <h1 className="text-xl text-light-gray">Define Property Floors</h1>
      <div className="flex justify-between items-center gap-3">
        <Input
          label="Floor Name"
          registration={register("name", {
            required: "Property Name is required",
          })}
          // error={errors.email?.message}
          placeholder="Enter Floor Name"
          isRequired={true}
        />
        <Button className="mt-10 py-5! " onClick={handleAddFloor}>
          Add
        </Button>
      </div>
      {floors.length > 0 && (
        <div className="flex gap-3 flex-wrap">
          {floors.map((floor) => (
            <Chips
              onDelete={() =>
                setValue(
                  "floors",
                  floors.filter((f) => f != floor),
                )
              }
              title={floor}
              key={floor}
            />
          ))}
        </div>
      )}

      <div className="flex justify-between gap-2 space-y-2">
        <Input
          label="Bedroom"
          registration={register("matterportLink", {
            required: "Property Name is required",
          })}
          // error={errors.email?.message}
          placeholder="Enter Link"
          isRequired={true}
        />
        <Input
          label="Bathroom"
          registration={register("squareFootage", {
            required: "Property Name is required",
          })}
          // error={errors.email?.message}
          placeholder="eg., 1200"
          isRequired={true}
        />
      </div>
    </>
  );
};
const PropertyLocation = ({
  register,
  setValue,
  control,
}: {
  register: UseFormRegister<FormValues>;
  watch: UseFormWatch<FormValues>;
  setValue: UseFormSetValue<FormValues>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<FormValues, any, FormValues>;
}) => {
  const [countrySearch, setCountrySearch] = useState<string>("");
  const [citySearch, setCitySearch] = useState<string>("");

  const countryValue = useWatch({ control, name: "country" });

  const countries = useMemo(() => [...Country.getAllCountries()], []);

  const cities = useMemo(
    () => City.getCitiesOfCountry(countryValue),
    [countryValue],
  );

  const countryItems = useMemo(
    () => [
      ...new Set(
        countries
          .map((country) => ({
            label: country.name,
            value: country.isoCode,
          }))
          .sort((a, b) => a.label.localeCompare(b.label)),
      ),
    ],
    [countries],
  ) as ISelectItems[];

  const cityItems = useMemo(
    () => [
      ...new Set(
        cities
          ?.map((city) => ({
            label: city.name,
            value: city.name,
          }))
          .sort((a, b) => a.label.localeCompare(b.label)),
      ),
    ],
    [cities],
  ) as ISelectItems[];
  const handleCountryChange = (
    value: string,
    onChange: (val: string) => void,
  ) => {
    onChange(value);
    setValue("city", "");
    setCountrySearch("");
    setCitySearch("");
  };

  return (
    <>
      <h1 className="text-xl text-light-gray">Address & Location</h1>
      <Input
        label="Address"
        registration={register("name", {
          required: "Property Name is required",
        })}
        // error={errors.email?.message}
        placeholder="Enter Floor Name"
        isRequired={true}
      />

      <Controller
        name="country"
        control={control}
        rules={{ required: "Country is required" }}
        render={({ field }) => (
          <div className="w-full flex flex-col gap-1.5">
            <LabelComponent isRequired={true} label="Country" />
            <SingleSelect
              id="country"
              placeholder="Select"
              value={field.value}
              className="select-no-scrollbar w-full"
              onChange={(value) => handleCountryChange(value, field.onChange)}
              triggerClassName="min-h-11 min-w-36 border"
              items={countryItems}
              searchValue={countrySearch}
              onSearchChange={setCountrySearch}
              searchPlaceholder="Search countries..."
              contentClassName="placeholder:opacity-50"
            />
            {/* {errors.country && (
              <span className="text-xs text-red-500">
                {errors.country.message}
              </span>
            )} */}
          </div>
        )}
      />

      <Controller
        name="city"
        control={control}
        rules={cityItems.length > 0 ? { required: "City is required" } : {}}
        render={({ field }) => (
          <div className="w-full flex flex-col gap-1.5">
            <LabelComponent isRequired={true} label="City" />

            <SingleSelect
              id="city"
              placeholder="Search"
              className="select-no-scrollbar w-full"
              value={field.value}
              onChange={field.onChange}
              triggerClassName="min-h-11 min-w-36 border"
              items={cityItems}
              disabled={!cities || cities.length === 0}
              searchValue={citySearch}
              onSearchChange={setCitySearch}
              searchPlaceholder="Search cities..."
              contentClassName="placeholder:opacity-50"
            />
            {/* {errors.city && (
              <span className="text-xs text-red-500">
                {errors.city.message}
              </span>
            )} */}
          </div>
        )}
      />
      <Input
        label="Zip Code"
        registration={register("squareFootage", {
          required: "Property Name is required",
        })}
        // error={errors.email?.message}
        placeholder="eg., 1200"
        isRequired={true}
      />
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
    <Button className="max-w-fit bg-secondary-light text-primary py-2! hover:bg-secondary-light/80 ">
      {title}
      <Image src={crossIcon} alt="cross" onClick={onDelete} />
    </Button>
  );
};
