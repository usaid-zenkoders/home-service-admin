'use client';

import React, { Fragment, useState } from 'react';
import InfiniteScroll from 'react-infinite-scroll-component';
import Image from 'next/image';
import profileIcon from '@/../public/assets/icons/profile-icon.svg';

import { InfiniteDropdownProps } from '@/common/types/interfaces/common';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import DataLoader from '../common/data-loader';

const InfiniteDropdown: React.FC<InfiniteDropdownProps> = ({
  className,
  options,
  value,
  setValue,
  placeholder,
  hasNextPage,
  total,
  disabled,
  fetchNextPage,
  isPending,
  dropdownClassName,
  children,
  loaderText,
  isProjectDropDown = false,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState<boolean>(false);
  const selectedOption = options?.find(opt => opt.value === value);
  return (
    <Fragment>
      <Select
        disabled={disabled}
        value={value as string}
        onValueChange={value => setValue?.(value)}
        open={dropdownOpen}
        onOpenChange={setDropdownOpen}
      >
        <SelectTrigger
          className={`p-4 border rounded-lg !h-10  ${className}`}
          translate='no'
        >
          <SelectValue
            placeholder={placeholder ?? 'Select'}
            translate='no'
          >
            {isProjectDropDown ? (
              <div className='flex gap-1 items-center'>
                {selectedOption?.profileImage && (
                  <Image
                    src={selectedOption?.profileImage}
                    alt='Project logo'
                    width={25}
                    height={25}
                    className='aspect-square rounded-full'
                  />
                )}
                {options?.find(opt => opt.value === value)?.label ||
                  value ||
                  placeholder}
              </div>
            ) : value ? (
              options?.find(opt => opt.value === value)?.label || value
            ) : (
              <span>{placeholder ?? 'Select'}</span>
            )}
          </SelectValue>
        </SelectTrigger>

        <SelectContent
          className={`bg-white rounded-md shadow-lg border-2 text-foreground-light hover:text-foreground-light min-w-[--radix-select-trigger-width] max-w-[90vw] xs:max-w-full ${dropdownClassName} `}
          translate='no'
        >
          {children}
          {isPending ? (
            <DataLoader className='p-6' />
          ) : (
            <div
              id='scrollableDiv'
              className='overflow-y-auto max-h-50'
            >
              {!options?.length ? (
                <div className='text-sm text-center p-2'>
                  No options available...
                </div>
              ) : (
                <InfiniteScroll
                  dataLength={total}
                  hasMore={dropdownOpen && hasNextPage}
                  next={() => {
                    if (dropdownOpen) fetchNextPage?.();
                  }}
                  loader={
                    <div className='flex justify-center text-foreground-light text-sm font-semibold p-6'>
                      {loaderText ? loaderText : 'Fetching more projects...'}
                    </div>
                  }
                  scrollableTarget='scrollableDiv'
                >
                  {options?.map((option, index) => (
                    <SelectItem
                      key={index}
                      value={
                        option.value === 'exhibitor_manager'
                          ? 'Exhibitor'
                          : option.value
                      }
                      className={`cursor-pointer border-b ${!isProjectDropDown && 'py-4 pl-4'}`}
                      defaultChecked={option.value === 'all'}
                    >
                      {option.profileImage ? (
                        <div
                          className={`flex items-center ${isProjectDropDown ? 'gap-1' : 'gap-3'}`}
                        >
                          <Image
                            src={option?.profileImage ?? profileIcon}
                            alt='recipient icon'
                            height={30}
                            width={30}
                            className='rounded-full aspect-square'
                          />
                          <div className='flex flex-col'>
                            <span className='font-normal text-black'>
                              {option.value === 'exhibitor_manager'
                                ? 'Exhibitor'
                                : option.label}
                            </span>
                            {!isProjectDropDown && (
                              <span className='text-sm text-foreground-light'>
                                {option.email ?? 'N/A'}
                              </span>
                            )}
                          </div>
                        </div>
                      ) : option.value === 'exhibitor_manager' ? (
                        'Exhibitor'
                      ) : (
                        option.label
                      )}
                    </SelectItem>
                  ))}
                </InfiniteScroll>
              )}
            </div>
          )}
        </SelectContent>
      </Select>
    </Fragment>
  );
};

export default InfiniteDropdown;
