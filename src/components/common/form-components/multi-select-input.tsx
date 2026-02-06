'use client';

import { MultiSelectInputProps } from '@/common/types/interfaces/common';
import { Checkbox } from '@/components/ui/checkbox';
import { ChevronDownIcon } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';

const MultiSelectInput: React.FC<MultiSelectInputProps> = ({
  label,
  name,
  className,
  options,
  values,
  required,
  setValue,
  error,
  helperText,
  placeholder,
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedValues, setSelectedValues] = useState<string[] | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Sync local state with Formik
    if (setValue) setValue(selectedValues);
  }, [selectedValues]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div
      className='relative space-y-2'
      ref={dropdownRef}
    >
      <div className='flex gap-1'>
        <label className='text-sm'>{label}</label>
        {required && <span className='text-red-500'>*</span>}
      </div>
      <button
        type='button'
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center cursor-pointer gap-2 border p-4 text-sm text-foreground-light rounded-lg justify-between  capitalize ${className && className}`}
      >
        <span className='block overflow-hidden text-ellipsis whitespace-nowrap'>
          {values?.length ? values.join(', ') : placeholder}
        </span>
        <ChevronDownIcon className='size-6 opacity-50' />
      </button>
      {isOpen && (
        <div className='absolute top-20 z-10 right-0 w-full border rounded-lg bg-white shadow-lg overflow-y-auto h-40'>
          {options?.map((option, index) => {
            const id = `${name || 'multi'}-${option.value}`;
            const isChecked = values?.includes(option.value) || false;

            return (
              <label
                key={index}
                htmlFor={id}
                className='flex items-center space-x-2 p-4 border-b cursor-pointer'
              >
                <Checkbox
                  id={id}
                  name={name}
                  checked={isChecked}
                  onCheckedChange={checked => {
                    if (checked) {
                      setSelectedValues(prev => [
                        ...(prev || []),
                        option.value,
                      ]);
                    } else {
                      setSelectedValues(prev =>
                        (prev || []).filter(item => item !== option.value),
                      );
                    }
                  }}
                  className='cursor-pointer'
                />
                <span className='text-sm leading-none capitalize'>
                  {option.label ?? 'N/A'}
                </span>
              </label>
            );
          })}
        </div>
      )}
      {error && <p className='text-red-500 text-sm'>{helperText}</p>}
    </div>
  );
};

export default MultiSelectInput;
