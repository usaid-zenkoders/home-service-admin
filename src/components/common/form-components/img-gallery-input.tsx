import Image from 'next/image';
import React, { useMemo } from 'react';
import { GoPlus } from 'react-icons/go';
import { CustomImgGalleryInputProps } from '../../types/interfaces/common';

const ImgGalleryInput: React.FC<CustomImgGalleryInputProps> = ({
  label,
  required,
  error,
  helperText,
  name,
  acceptedFormat,
  values,
  setFormFields,
  field_type,
  id,
  ...rest
}) => {
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    if (!file) return;

    if (setFormFields) {
      setFormFields(prev =>
        prev?.map(field => {
          // Only update the matching gallery field
          if (field.variant === 'gallery' && field.id === id) {
            const currentFiles =
              Array.isArray(field.value) &&
              field.value.every(v => v instanceof File)
                ? field.value
                : [];

            return {
              ...field,
              value: [...currentFiles, file] as File[],
            };
          }

          return field;
        }),
      );
    }
  };

  const imgUrls = useMemo(() => {
    if (field_type === 'gallery' && Array.isArray(values)) {
      return values.map(file => URL.createObjectURL(file));
    }
    return [];
  }, [values, field_type]);

  return (
    <div className='flex flex-col gap-2'>
      <div className='flex gap-1'>
        <label className='text-sm'>{label}</label>
        {required && <span className='text-red-500'>*</span>}
      </div>
      <div className='w-full flex items-center flex-wrap gap-2'>
        {imgUrls?.map((value, index) => (
          <Image
            key={index}
            src={value}
            alt='img'
            width={200}
            height={200}
            className='w-[200px] h-[200px]'
          />
        ))}
        <label
          htmlFor={name}
          className='flex flex-col items-center justify-center w-40 h-40 border rounded-2xl cursor-pointer hover:bg-light-gray duration-200'
        >
          <div className='flex items-center font-semibold text-gray-400 gap-2'>
            <GoPlus size={20} />
            Add Image
          </div>
          <input
            id={name}
            type='file'
            className='hidden'
            onChange={handleFileChange}
            accept={acceptedFormat}
            {...rest}
          />
        </label>
      </div>
      {error && <p className='text-red-500 text-sm'>{helperText}</p>}
    </div>
  );
};

export default ImgGalleryInput;
