import { Input as InputComponent } from "@/src/components/ui/input";
import React from "react";
import { UseFormRegisterReturn } from "react-hook-form";
import Image from "next/image";
import linkIcon from "@/public/assets/icons/link.svg";
import { LabelComponent } from "./label-component";

interface InputProps extends React.ComponentProps<"input"> {
  label?: string;
  error?: string;
  isRequired?: boolean;
  registration?: UseFormRegisterReturn; // NEW: pass RHF register
  isLink?: boolean;
}

const Input: React.FC<InputProps> = ({
  label,
  error,
  isRequired,
  className,
  registration, // destructure RHF registration
  isLink,
  ...props
}) => {
  return (
    <div className="flex flex-col w-full gap-1">
      {label && (
        <LabelComponent
          disabled={props.disabled ?? false}
          isRequired={isRequired ?? false}
          label={label}
          name={props.name ?? ""}
        />
      )}
      <div className="relative w-full">
        <InputComponent
          {...props}
          {...registration}
          className={`bg-white px-3 py-6 border border-gray-200 placeholder:text-grey-50 text-xs ${className}`}
        />

        {error && (
          <div className="text-red-500 text-sm font-normal">{error}</div>
        )}

        {isLink && (
          <Image
            src={linkIcon}
            alt="Link"
            className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 sm:w-6 sm:h-6"
          />
        )}
      </div>
    </div>
  );
};

export default Input;
