import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DropdownLoader } from "./dropdown-loader";
import { UseFormSetValue } from "react-hook-form";

interface IDropdownOptions {
  id: string;
  value: string;
}

interface BasicDropdownProps {
  label: string;
  placeholder: string;
  options: IDropdownOptions[];
  required: boolean;
  isLoading: boolean;
  value: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setValue: UseFormSetValue<any>;
  fieldName: string;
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
}: BasicDropdownProps) {
  return (
    <div className="flex flex-col">
      <div className="flex gap-1 mb-1">
        <label className="text-sm font-normal">{label}</label>
        {required && <span className="text-red-500">*</span>}
      </div>

      <Select
        disabled={isLoading}
        value={value}
        onValueChange={(v) => setValue(fieldName, v)}
      >
        <SelectTrigger className="w-full h-12! data-placeholder:text-grey-50">
          <SelectValue
            placeholder={isLoading ? "Loading..." : (placeholder ?? "Select")}
          />
        </SelectTrigger>

        <SelectContent>
          {isLoading ? (
            <DropdownLoader />
          ) : !options?.length ? (
            <div className="text-sm text-center p-2 text-muted-foreground">
              No options available...
            </div>
          ) : (
            options.map(({ id, value }, index) => (
              <SelectItem
                key={id}
                value={id}
                className={` ${index !== options.length - 1 && `border-b`} cursor-pointer`}
              >
                {value}
              </SelectItem>
            ))
          )}
        </SelectContent>
      </Select>
    </div>
  );
}
