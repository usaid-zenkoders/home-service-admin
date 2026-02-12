"use client";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select";
import { DropdownLoader } from "./dropdown-loader";
import { UseFormSetValue } from "react-hook-form";
import { Button } from "../ui/button";
import { PlusIcon } from "lucide-react";

export interface IDropdownOptions {
  label: string;
  value: string;
}

interface BasicDropdownProps {
  label?: string;
  placeholder: string;
  options: IDropdownOptions[];
  required: boolean;
  isLoading: boolean;
  value: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setValue?: UseFormSetValue<any>;
  fieldName: string;
  triggerClassName?: string;
  onAddFloor?: () => void;
  showAddFloorButton?: boolean;
  error?: string;
}

export function BasicDropdown({
  label,
  options,
  placeholder,
  required,
  isLoading = false,
  value,
  fieldName,
  setValue,
  triggerClassName,
  onAddFloor,
  showAddFloorButton,
  error,
}: BasicDropdownProps) {
  return (
    <div className="flex flex-col">
      {label && (
        <div className="flex gap-1 mb-1">
          <label className="text-sm font-normal">{label}</label>
          {required && <span className="text-red-500">*</span>}
        </div>
      )}

      <Select value={value} onValueChange={(v) => setValue?.(fieldName, v)}>
        <SelectTrigger
          className={`w-full h-12! data-placeholder:text-grey-50!  data-placeholder:text-xs! sm:data-placeholder:text-sm!  ${triggerClassName}`}
        >
          <SelectValue
            placeholder={isLoading ? "Loading..." : (placeholder ?? "Select")}
          />
        </SelectTrigger>

        <SelectContent>
          {isLoading ? (
            <DropdownLoader />
          ) : !options?.length ? (
            <>
              {!showAddFloorButton ? (
                <div className="text-sm text-center p-2 text-muted-foreground">
                  No options available...
                </div>
              ) : (
                <Button
                  variant={"link"}
                  className="py-4! h-4 text-sm! no-underline! cursor-pointer"
                >
                  <PlusIcon />
                  Add Floor
                </Button>
              )}
            </>
          ) : (
            <>
              {options.map(({ label, value }, index) => (
                <SelectItem
                  key={value}
                  value={value}
                  className={` ${(index !== options.length - 1 || showAddFloorButton) && `border-b`} cursor-pointer`}
                >
                  {label}
                </SelectItem>
              ))}
              {showAddFloorButton && (
                <Button
                  variant={"link"}
                  className="py-4! h-4 text-sm! no-underline! cursor-pointer px-1! "
                  onClick={onAddFloor}
                >
                  <PlusIcon />
                  Add Floor
                </Button>
              )}
            </>
          )}
        </SelectContent>
      </Select>
      {error && <p className={`text-red-500 text-sm`}>{error}</p>}
    </div>
  );
}
