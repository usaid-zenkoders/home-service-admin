import { cn } from "@/src/lib/utils";
import { ChevronDown, ChevronUp } from "lucide-react";
import React, { JSX, useEffect, useRef, useState } from "react";
import { Input } from "../ui/input";

export interface ISelect {
  items: ISelectItems[];
  className?: string;
  triggerClassName?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
  value?: string;
  selectItemClassName?: string;
  trigger?: React.ReactNode;
  disabled?: boolean;
}

export interface ISelectItems {
  label: string | JSX.Element;
  value: string;
}

export interface ISelect {
  items: ISelectItems[];
  className?: string;
  triggerClassName?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
  value?: string;
  selectItemClassName?: string;
  trigger?: React.ReactNode;
  disabled?: boolean;
  id: string;
}

interface Props extends ISelect {
  searchValue?: string;
  onSearchChange?: (val: string) => void;
  searchPlaceholder?: string;
  isTranslationApplicable?: "yes" | "no";
  contentClassName?: string;
}

const SingleSelect = ({
  items,
  className,
  placeholder,
  value,
  triggerClassName,
  trigger,
  onChange,
  selectItemClassName,
  contentClassName,
  disabled,
  id,
  searchValue = "",
  onSearchChange,
  searchPlaceholder = "Search...",
  isTranslationApplicable = "yes",
}: Props) => {
  const [open, setOpen] = useState<boolean>(false);
  const [highlightIndex, setHighlightIndex] = useState<number>(0);
  const wrapperRef: React.RefObject<HTMLDivElement | null> =
    useRef<HTMLDivElement>(null);
  const inputRef: React.RefObject<HTMLInputElement | null> =
    useRef<HTMLInputElement>(null);

  const filteredItems: ISelectItems[] = items?.filter((item) =>
    item.label.toString().toLowerCase().includes(searchValue.toLowerCase()),
  );

  const handleSelect = (val: string) => {
    if (disabled) return;
    onChange?.(val);
    onSearchChange?.("");
    setOpen(false);
    setHighlightIndex(0);
  };

  // Keyboard navigation
  const handleKeyDown: (e: React.KeyboardEvent) => void = (
    e: React.KeyboardEvent,
  ) => {
    if (!open) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setOpen(true);
      }
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightIndex((prev) =>
        prev === filteredItems.length - 1 ? 0 : prev + 1,
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightIndex((prev) =>
        prev === 0 ? filteredItems.length - 1 : prev - 1,
      );
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filteredItems.length > 0) {
        handleSelect(filteredItems[highlightIndex].value);
      }
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  // Focus search input when dropdown opens
  useEffect(() => {
    if (open && inputRef.current && onSearchChange) {
      inputRef.current.focus();
    }
  }, [open, onSearchChange]);

  // Close when clicked outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const selectedLabel = items?.find((i) => i.value === value)?.label;

  return (
    <div
      className={cn("relative w-full", className)}
      ref={wrapperRef}
      translate={isTranslationApplicable}
      onKeyDown={handleKeyDown}
    >
      {React.isValidElement(trigger) ? (
        trigger
      ) : (
        <button
          type="button"
          disabled={disabled}
          onClick={() => setOpen(!open)}
          className={cn(
            "w-full border rounded-md px-3 py-2 text-left flex justify-between items-center min-h-12! text-sm",
            triggerClassName,
            disabled
              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
              : "bg-white hover:border-gray-400",
          )}
          id={id}
        >
          <span
            translate="no"
            className={`${selectedLabel ? "opacity-100" : "text-grey-50 "}`}
          >
            {selectedLabel || placeholder || "Select"}
          </span>{" "}
          <span className="transition-transform duration-200 opacity-35">
            {open ? <ChevronUp /> : <ChevronDown />}
          </span>
        </button>
      )}

      {open && (
        <div
          className={cn(
            "absolute z-50 mt-1 w-full bg-white border rounded-md shadow-lg  sm:overflow-hidden flex flex-col",
            contentClassName,
          )}
        >
          {onSearchChange && (
            <div className="p-2 border-b">
              <Input
                ref={inputRef}
                onChange={(e) => {
                  onSearchChange?.(e.target.value);
                  setHighlightIndex(0);
                }}
                placeholder={searchPlaceholder}
                className="w-full"
                value={searchValue}
              />
            </div>
          )}

          <div className="sm:overflow-y-auto sm:max-h-60">
            {filteredItems?.length ? (
              filteredItems?.map((item, index) => (
                <div
                  key={item.value}
                  translate={isTranslationApplicable}
                  onClick={() => handleSelect(item.value)}
                  className={cn(
                    "px-3 py-2 cursor-pointer capitalize hover:bg-gray-100 transition-colors border-b",
                    selectItemClassName,
                    value === item.value && "bg-blue-50 font-medium",
                    index === highlightIndex && "bg-gray-100",
                  )}
                >
                  <span translate="no">{item.label}</span>
                </div>
              ))
            ) : (
              <div className="px-3 py-2 text-sm text-gray-400 text-center">
                No results found
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SingleSelect;
