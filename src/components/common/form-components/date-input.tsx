"use client";

import { format } from "date-fns";
import calendarIcon from "@/public/assets/icons/calendar-grey.svg";
import { Button } from "@/src/components/ui/button";
import { Calendar } from "@/src/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/src/components/ui/popover";
import { cn } from "@/src/lib/utils";
import { FC, useState } from "react";
import Image from "next/image";

interface DateInputProps {
  label?: string;
  placeholder?: string;

  date: Date | null;
  onChange: (date: Date | undefined) => void;

  error?: boolean;
  helperText?: string;

  disableDate?: (date: Date) => boolean;

  required?: boolean;
  disabled?: boolean;

  className?: string;
}

const DateInput: FC<DateInputProps> = ({
  label,
  placeholder,
  date,
  onChange,
  error,
  helperText,
  disableDate,
  required,
  className,
  disabled,
}) => {
  const [isDateOpen, setDateOpen] = useState(false);

  return (
    <div className="flex flex-col gap-y-2 mb-3 w-full" translate="no">
      {(label || required) && (
        <div className="flex items-center gap-1">
          {label && <label className="text-sm font-normal">{label}</label>}
          {required && <span className="text-red-500">*</span>}
        </div>
      )}

      <Popover
        open={isDateOpen}
        onOpenChange={disabled ? undefined : setDateOpen}
      >
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant={disabled ? "secondary" : "default"}
            className={cn(
              "w-full justify-between border font-normal text-black bg-white hover:bg-white rounded-lg py-4.5",
              !date && "text-muted-foreground",
              className,
            )}
            disabled={disabled}
          >
            {date ? (
              format(date, "PPP")
            ) : (
              <span className="text-grey-50">
                {placeholder || "Select date"}
              </span>
            )}

            <Image
              src={calendarIcon}
              alt="calendar-icon"
              height={20}
              width={20}
            />
          </Button>
        </PopoverTrigger>

        <PopoverContent
          className="w-auto p-0 bg-white"
          align="start"
          translate="no"
        >
          <Calendar
            mode="single"
            selected={date ?? undefined}
            onSelect={(value) => {
              onChange(value);
              setDateOpen(false);
            }}
            disabled={disableDate}
          />
        </PopoverContent>
      </Popover>

      {error && helperText && (
        <p className="text-sm font-normal text-red-500">{helperText}</p>
      )}
    </div>
  );
};

export default DateInput;
