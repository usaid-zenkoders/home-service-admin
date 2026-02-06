'use client';

import { InfiniteMultiSelectProps } from '@/common/types/interfaces/common';
import { Checkbox } from '@/components/ui/checkbox';
import { ChevronDownIcon } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import Image from 'next/image';
import profileIcon from '@/../public/assets/icons/profile-icon.svg';
import SearchBar from '../common/search-bar';
import DataLoader from '../common/data-loader';
const InfiniteMultiSelect: React.FC<InfiniteMultiSelectProps> = ({
  name,
  error,
  total,
  label,
  values,
  options,
  required,
  setValue,
  className,
  helperText,
  noDataText,
  placeholder,
  hasNextPage,
  fetchNextPage,
  dropdownClassName,
  isInterestType,
  showSearch,
  search,
  setSearch,
  isLoading,
  loaderText,
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedValues, setSelectedValues] = useState<string[] | null>(
    values || [],
  );

  useEffect(() => {
    setSelectedValues(values || []);
  }, [values]);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Sync local state with Formik
    if (setValue && JSON.stringify(selectedValues) !== JSON.stringify(values)) {
      setValue(selectedValues);
    }
  }, [selectedValues]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(target) &&
        buttonRef.current &&
        !buttonRef.current.contains(target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const valueArray = options
    .filter(option => values?.includes(String(option.value)))
    .map(option => option.label ?? 'N/A');
  return (
    <div className='space-y-2'>
      {label && (
        <div className='flex gap-1'>
          <label className='text-sm'>{label}</label>
          {required && <span className='text-red-500'>*</span>}
        </div>
      )}
      <div className='relative'>
        <button
          type='button'
          ref={buttonRef}
          onClick={() => setIsOpen(!isOpen)}
          className={`flex items-center cursor-pointer gap-2 border text-sm rounded-lg justify-between capitalize ${className}`}
        >
          <span className='block overflow-hidden text-ellipsis whitespace-nowrap'>
            {isInterestType && values?.length
              ? 'Add more interests'
              : values?.length
                ? valueArray.join(', ')
                : placeholder}
          </span>
          <ChevronDownIcon className='size-6 opacity-50' />
        </button>
        {isOpen && (
          <div className='lg:top-16 bottom-16 w-full z-20'>
            <div
              ref={dropdownRef}
              id='scrollableDiv'
              className={`w-full border rounded-lg shadow-lg overflow-y-auto max-h-50  ${dropdownClassName && dropdownClassName}`}
            >
              {showSearch && setSearch && (
                <SearchBar
                  search={search ?? ''}
                  setSearch={setSearch}
                  className='lg:w-[98%]  ml-2 my-2'
                />
              )}

              {isLoading ? (
                <div className=' min-h-[10vh] max-h-[17vh] flex justify-center items-center text-foreground-light'>
                  <DataLoader />
                </div>
              ) : !options.length ? (
                <div className=' min-h-[10vh] max-h-[17vh] flex justify-center items-center text-foreground-light'>
                  {noDataText}
                </div>
              ) : (
                <InfiniteScroll
                  dataLength={total}
                  hasMore={hasNextPage}
                  next={fetchNextPage ? fetchNextPage : () => {}}
                  loader={
                    <div className='flex justify-center text-foreground-light  font-normal p-6'>
                      {loaderText ?? 'Fetching more projects...'}
                    </div>
                  }
                  scrollableTarget='scrollableDiv'
                >
                  {options?.map((option, index) => {
                    const id = `${name || 'multi'}-${option.value}`;
                    const isChecked =
                      values?.includes(String(option.value)) || false;

                    return (
                      <label
                        key={index}
                        htmlFor={id}
                        className='flex items-center space-x-2 p-4 border-b cursor-pointer'
                      >
                        <Checkbox
                          id={id}
                          name={name}
                          translate='no'
                          checked={isChecked}
                          onCheckedChange={checked => {
                            if (checked) {
                              setSelectedValues(prev => [
                                ...(prev || []),
                                String(option.value),
                              ]);
                            } else {
                              setSelectedValues(prev =>
                                (prev || []).filter(
                                  item => item !== String(option.value),
                                ),
                              );
                            }
                          }}
                          className='cursor-pointer'
                        />
                        {option?.profileImage ? (
                          <>
                            <Image
                              src={option?.profileImage ?? profileIcon}
                              alt='recepient icon'
                              height={30}
                              width={30}
                              className='rounded-full aspect-square'
                            />
                            <div>
                              <p className='text-gray-700'>
                                {option?.label ?? 'N/A'}
                              </p>
                              <p className='text-foreground-light text-sm'>
                                {option?.email ?? 'N/A'}
                              </p>
                            </div>
                          </>
                        ) : (
                          <span className='text-sm capitalize'>
                            {option.label ?? 'N/A'}
                          </span>
                        )}
                      </label>
                    );
                  })}
                </InfiniteScroll>
              )}
            </div>
          </div>
        )}
      </div>
      {error && <p className='text-red-500 text-sm'>{helperText}</p>}
    </div>
  );
};

export default InfiniteMultiSelect;
