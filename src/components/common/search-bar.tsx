"use client";
import { useDebounce } from "@/src/hooks/useDebounce";
import { X } from "lucide-react";
import { Dispatch, FC, SetStateAction, useEffect, useState } from "react";
import { CiSearch } from "react-icons/ci";

interface SearchBarProps {
  search: string;
  setSearch: Dispatch<SetStateAction<string>>;
  className: string;
  placeholder?: string;
  showSearchIconAtEnd?: boolean;
  placeholderClassName?: string;
}
const SearchBar: FC<SearchBarProps> = ({
  search,
  setSearch,
  className,
  placeholder,
  showSearchIconAtEnd,
  placeholderClassName,
}) => {
  const [value, setValue] = useState(search);
  const searchValue = useDebounce(value, 800);
  useEffect(() => setSearch(searchValue), [searchValue, setSearch]);

  return (
    <div
      className={`flex items-center justify-between gap-2 rounded-lg p-2 group border lg:w-2/5 focus-within:border-primary duration-200 ${className && className}`}
    >
      <div className="flex items-center gap-2 w-full">
        {!showSearchIconAtEnd && <CiSearch size={24} />}
        <input
          type="text"
          placeholder={placeholder ?? "Search..."}
          className={`focus:outline-none w-full placeholder:font-medium ${placeholderClassName}`}
          value={value || ""}
          onKeyDown={(e) => e.stopPropagation()}
          onChange={(e) => {
            setValue(e.target.value);
            e.preventDefault();
          }}
        />
        {showSearchIconAtEnd && <CiSearch size={24} />}
      </div>
      {search && (
        <button
          onClick={() => {
            setValue("");
          }}
        >
          <X size={15} color="#6E683B" />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
