import { LabelComponent } from "@/src/components/common/form-components/label-component";
import SingleSelect, {
  ISelectItems,
} from "@/src/components/common/single-select-component";
import { Country, City } from "country-state-city";
import { useState, useMemo } from "react";
import { Controller, useWatch } from "react-hook-form";
import Input from "@/src/components/common/form-components/input.component";
import { AddPropertyCommonProps } from "@/src/types/interfaces/property";

export const PropertyLocation = ({
  register,
  setValue,
  control,
  errors,
}: AddPropertyCommonProps) => {
  const [countrySearch, setCountrySearch] = useState<string>("");
  const [citySearch, setCitySearch] = useState<string>("");

  const countryValue = useWatch({ control, name: "country" });

  const countries = useMemo(() => [...Country.getAllCountries()], []);
  const cities = useMemo(
    () => City.getCitiesOfCountry(countryValue),
    [countryValue],
  );

  const countryItems = useMemo(
    () =>
      [
        ...new Set(countries.map((c) => ({ label: c.name, value: c.isoCode }))),
      ].sort((a, b) => a.label.localeCompare(b.label)),
    [countries],
  ) as ISelectItems[];

  const cityItems = useMemo(
    () =>
      [...new Set(cities?.map((c) => ({ label: c.name, value: c.name })))].sort(
        (a, b) => a.label.localeCompare(b.label),
      ),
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

      {/* Address */}
      <Input
        label="Address"
        registration={register("address", {
          required: "Address is required",
          minLength: {
            value: 4,
            message: "Address must be at least 4 characters",
          },
          maxLength: {
            value: 200,
            message: "Address should not exceed 200 characters",
          },
        })}
        placeholder="123 Main Street, Block A"
        isRequired={true}
        error={errors?.address?.message}
      />

      {/* Country */}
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
            {errors?.country && (
              <p className={`text-red-500 text-sm`}>
                {errors?.country?.message}
              </p>
            )}
          </div>
        )}
      />

      {/* City */}
      <Controller
        name="city"
        control={control}
        rules={cityItems.length > 0 ? { required: "City is required" } : {}}
        render={({ field }) => (
          <div className="w-full flex flex-col gap-1.5">
            <LabelComponent isRequired={cityItems.length > 0} label="City" />
            <SingleSelect
              id="city"
              placeholder="Search"
              value={field.value}
              onChange={field.onChange}
              className="select-no-scrollbar w-full"
              triggerClassName="min-h-11 min-w-36 border"
              items={cityItems}
              disabled={!cities || cities.length === 0}
              searchValue={citySearch}
              onSearchChange={setCitySearch}
              searchPlaceholder="Search cities..."
              contentClassName="placeholder:opacity-50"
            />
            {errors?.city && (
              <p className={`text-red-500 text-sm`}>{errors?.city?.message}</p>
            )}
          </div>
        )}
      />

      {/* Zip Code (optional) */}
      <Input
        label="Zip Code"
        registration={register("zipcode")}
        placeholder="e.g., 75500"
        isRequired={false}
      />
    </>
  );
};
