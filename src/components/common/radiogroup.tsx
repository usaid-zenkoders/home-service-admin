"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDownIcon, ChevronUpIcon } from "lucide-react";
import { cn } from "@/lib/utils";

import { Button } from "../ui/button";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";

export type Items = Record<
  string,
  {
    id: string;
    name: string;
  }[]
>;

interface Props {
  data: Items;
  label?: string;
  placeholder?: string;
  value: string;
  onChange: (val: string) => void;
  isRequired?: boolean;
  error?: string;
}

const RadioDropdownGroup: React.FC<Props> = ({
  data,
  label,
  //   placeholder = "Select an option",
  value,
  onChange,
  isRequired,
  error,
}) => {
  //   const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  // Find selected item label
  //   const selectedLabel = useMemo(() => {
  //     for (const category of Object.values(data)) {
  //       const found = category.find((item) => String(item.id) === value);
  //       if (found) return found.name;
  //     }
  //     return undefined;
  //   }, [data, value]);

  const toggleCategory = (category: string) => {
    setExpanded((prev) => ({ ...prev, [category]: !prev[category] }));
  };

  // Close when clicking outside
  //   useEffect(() => {
  //     function handleClick(e: MouseEvent) {
  //       if (!open) return;
  //       if (!wrapperRef.current) return;
  //       if (!wrapperRef.current.contains(e.target as Node)) {
  //         setOpen(false);
  //       }
  //     }

  //     function handleKey(e: KeyboardEvent) {
  //       if (e.key === "Escape") setOpen(false);
  //     }

  //     document.addEventListener("mousedown", handleClick);
  //     document.addEventListener("keydown", handleKey);
  //     return () => {
  //       document.removeEventListener("mousedown", handleClick);
  //       document.removeEventListener("keydown", handleKey);
  //     };
  //   }, [open]);

  return (
    <div className="flex flex-col" ref={wrapperRef}>
      {label && (
        <div className="flex gap-1 mb-1">
          <label className="text-base font-medium text-[#363636]">
            {label}
          </label>
          {isRequired && <span className="text-red-500">*</span>}
        </div>
      )}

      {/* Trigger */}
      {/* <div>
        <Button
          variant="outline"
          type="button"
          className={cn(
            "w-full justify-between h-14 !text-sm text-gray-700",
            !selectedLabel && "text-foreground-light",
          )}
          onClick={(e) => {
            e?.stopPropagation();
            setOpen((prev) => !prev);
          }}
          aria-expanded={open}
          aria-haspopup="listbox"
        >
          {selectedLabel ?? placeholder}
          {open ? (
            <ChevronUpIcon className="size-5 text-primary" />
          ) : (
            <ChevronDownIcon className="size-5 text-primary" />
          )}
        </Button>
      </div>

      {open && ( */}
      <div
        role="dialog"
        aria-label="options"
        className="mt-2 w-full rounded-md  "
      >
        <RadioGroup
          value={value}
          className="bg-primary-20"
          onValueChange={(val) => {
            onChange(val);
            //   setOpen(false);
          }}
        >
          {Object.entries(data).map(([category, items]) => {
            const isExpanded = !!expanded[category];
            if (!items.length) return null;
            return (
              <div
                key={category}
                className="border-b-2  last:border-b-0 bg-primary-20  hover:bg-primary-20/50"
              >
                <button
                  type="button"
                  onClick={() => toggleCategory(category)}
                  className="flex w-full justify-between items-center px-4 py-4 hover:cursor-pointer  "
                  aria-expanded={isExpanded}
                >
                  <span className="text-base font-medium capitalize ">
                    {category}
                  </span>
                  {isExpanded ? (
                    <ChevronUpIcon className="size-5 text-primary! " />
                  ) : (
                    <ChevronDownIcon className="size-5  text-primary!  " />
                  )}
                </button>

                {isExpanded && (
                  <div className="">
                    {items.map((item) => (
                      <label
                        key={item.id}
                        htmlFor={`radio-${item.id}`}
                        className="flex items-center justify-between gap-2 pl-8 pr-4 py-5 text-sm cursor-pointer hover:bg-primary-20/50 first:border-t-2 border-t "
                      >
                        <span className="text-grey-dark text-base! ">
                          {item.name}
                        </span>
                        <RadioGroupItem
                          id={`radio-${item.id}`}
                          value={item.id}
                          className="w-5 h-5 border-2 data-[state=checked]:border-primary border-gray-300"
                        />
                      </label>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </RadioGroup>
      </div>
      {/* )} */}

      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};

export default RadioDropdownGroup;
