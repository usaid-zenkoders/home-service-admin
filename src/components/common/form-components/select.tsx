"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import React from "react";
import { CustomSelectProps } from "../../types/interfaces/common";
import { ReactCountryFlag } from "react-country-flag";
import { languageToCountryMap } from "@/src/lib/utils";

const SelectInput: React.FC<CustomSelectProps> = ({
  label,
  name,
  required,
  containerClass,
  className,
  options,
  value,
  onChange,
  error,
  helperText,
  disabled,
  placeholder,
  showLanguageFlag,
  centerLabel,
}) => {
  return (
    <div className={`flex flex-col w-full ${containerClass}`} translate="no">
      <div className="flex gap-1" translate="no">
        <label className="text-sm" translate="no">
          {label}
        </label>
        {required && (
          <span className="text-red-500" translate="no">
            *
          </span>
        )}
      </div>
      <Select
        name={name}
        disabled={disabled}
        value={value?.toString()}
        onValueChange={onChange}
      >
        <SelectTrigger
          className={`p-4 border rounded-lg capitalize !h-10  
    ${centerLabel && "flex items-center justify-center md:justify-between"} ${className}`}
          translate="no"
        >
          <SelectValue
            placeholder={placeholder ?? "Select category"}
            translate="no"
          />
        </SelectTrigger>

        <SelectContent
          className="bg-white rounded-md shadow-lg border-2 text-foreground-light hover:text-foreground-light min-w-[--radix-select-trigger-width] max-w-[83vw] sm:max-w-full"
          translate="no"
        >
          {!options.length ? (
            <div className="text-sm text-center p-2">
              No options available...
            </div>
          ) : (
            options?.map((option, index) =>
              showLanguageFlag ? (
                <div
                  className="flex gap-1 items-center"
                  key={index}
                  translate="no"
                >
                  <ReactCountryFlag
                    countryCode={
                      languageToCountryMap[option.language_code ?? "US"]
                    }
                    svg
                    style={{
                      width: "1.5em",
                      height: "1.5em",
                      borderRadius: "2px",
                    }}
                    translate="no"
                    title={option.label}
                  />
                  <SelectItem
                    key={index}
                    value={option.value as string}
                    className="cursor-pointer capitalize"
                    translate="no"
                  >
                    {option.label}
                  </SelectItem>
                </div>
              ) : (
                <SelectItem
                  key={index}
                  value={option.value as string}
                  className="cursor-pointer capitalize"
                  translate="no"
                >
                  {option.label}
                </SelectItem>
              ),
            )
          )}
        </SelectContent>
      </Select>
      {error && <p className="text-red-500 text-sm">{helperText}</p>}
    </div>
  );
};

export default SelectInput;
