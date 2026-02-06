'use client';

import imgUpload from '@/../public/assets/icons/img-upload.svg';
import { useUploadFile } from '@/common/services/mutations/upload-file.mutation';
import { CustomFileInputProps } from '@/common/types/interfaces/common';
import Image from 'next/image';
import React, { Fragment, useEffect, useRef, useState } from 'react';
import { RxCross1 } from 'react-icons/rx';
import ProgressUpload from '../upload-progressbar';

type FileSlot = {
  index: number;
  url: string;
  error: string;
  progress: number;
  fileName: string;
  fileSize: string;
};

const INITIAL_SLOTS: FileSlot[] = [
  { index: 0, url: '', error: '', progress: 0, fileName: '', fileSize: '' },
  { index: 1, url: '', error: '', progress: 0, fileName: '', fileSize: '' },
];

const MultiFileInput: React.FC<CustomFileInputProps> = ({
  orientationText,
  acceptedFormat,
  setFieldValue,
  setTemplateFields,
  formikName,
  className,
  children,
  required,
  format,
  label,
  icon,
  text,
  id,
  value,
  isPreview,
  ...rest
}) => {
  const [slots, setSlots] = useState<FileSlot[]>(INITIAL_SLOTS);
  const abortControllers = useRef<Record<number, AbortController>>({});

  const { mutate: uploadFile } = useUploadFile();

  /* sync external value */
  useEffect(() => {
    setSlots(prev =>
      prev.map((slot, i) => ({
        ...slot,
        url: value?.[i] ?? '',
      })),
    );
  }, [value]);

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    index: number,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    event.target.value = '';

    /* validation */
    if (file.size > 5 * 1024 * 1024) {
      setSlots(prev =>
        prev.map(s =>
          s.index === index
            ? { ...s, error: 'Image must be less than 5MB' }
            : s,
        ),
      );
      return;
    }

    if (!['image/png', 'image/jpg', 'image/jpeg'].includes(file.type)) {
      setSlots(prev =>
        prev.map(s =>
          s.index === index
            ? {
                ...s,
                error:
                  'Unsupported file format. Please upload PNG, JPG or JPEG files only.',
              }
            : s,
        ),
      );
      return;
    }

    setSlots(prev =>
      prev.map(s => (s.index === index ? { ...s, error: '', progress: 0 } : s)),
    );

    const formData = new FormData();
    formData.append('files', file);

    const controller = new AbortController();
    abortControllers.current[index] = controller;
    setSlots(prev =>
      prev.map(s =>
        s.index === index
          ? {
              ...s,
              fileName: file.name,
              fileSize: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
            }
          : s,
      ),
    );

    uploadFile(
      {
        files: formData,
        cancelToken: controller.signal,
        onProgress: p => {
          setSlots(prev =>
            prev.map(s => (s.index === index ? { ...s, progress: p } : s)),
          );
        },
      },
      {
        onSuccess: data => {
          const url = data.urls[0];

          setSlots(prev =>
            prev.map(s => (s.index === index ? { ...s, url, progress: 0 } : s)),
          );

          setFieldValue?.(formikName, url);

          if (setTemplateFields) {
            setTemplateFields(prev =>
              prev.map(f => {
                if (f.id !== id || !Array.isArray(f.value)) return f;
                const next = [...f.value];
                next[index] = url;
                return { ...f, value: next };
              }),
            );
          }

          delete abortControllers.current[index];
        },
        onError(err) {
          if (err?.name !== 'CanceledError') {
            setSlots(prev =>
              prev.map(s =>
                s.index === index
                  ? { ...s, error: 'Upload failed', progress: 0 }
                  : s,
              ),
            );
          }
          delete abortControllers.current[index];
        },
      },
    );
  };

  const handleRemove = (index: number) => {
    abortControllers.current[index]?.abort();
    delete abortControllers.current[index];

    setSlots(prev =>
      prev.map(s =>
        s.index === index
          ? { ...s, url: '', progress: 0, fileName: '', fileSize: '' }
          : s,
      ),
    );

    if (setTemplateFields) {
      setTemplateFields(prev =>
        prev.map(f =>
          f.id === id && Array.isArray(f.value)
            ? { ...f, value: f.value.filter((_, i) => i !== index) }
            : f,
        ),
      );
    }
  };

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {!isPreview && (
        <div className='flex gap-1'>
          <label className='text-sm'>{label}</label>
          {required && <span className='text-red-500'>*</span>}
        </div>
      )}

      <div className='grid grid-cols-2 gap-2'>
        {slots.map(slot =>
          slot.progress > 0 ? (
            <ProgressUpload
              key={slot.index}
              fileName={slot.fileName}
              fileSize={slot.fileSize}
              progress={slot.progress}
              onCancel={() => {
                abortControllers.current[slot.index]?.abort();
                delete abortControllers.current[slot.index];
                setSlots(prev =>
                  prev.map(s =>
                    s.index === slot.index ? { ...s, progress: 0 } : s,
                  ),
                );
              }}
              className='p-2 pt-22'
            />
          ) : slot.url ? (
            <div
              key={slot.index}
              className='relative rounded-lg overflow-hidden'
            >
              {!isPreview && (
                <button
                  type='button'
                  className='absolute z-10 top-2 right-2 bg-white text-red-500 p-1 rounded-full'
                  onClick={() => handleRemove(slot.index)}
                >
                  <RxCross1 />
                </button>
              )}
              <Image
                src={slot.url}
                alt='uploaded'
                width={400}
                height={300}
                className='object-cover w-full h-[300px]'
              />
            </div>
          ) : (
            <div
              key={slot.index}
              className='flex flex-col gap-2 justify-center'
            >
              <label
                htmlFor={`${formikName}-${slot.index}`}
                className='flex flex-col items-center justify-center w-full h-64 border rounded-lg cursor-pointer hover:bg-gray-100 duration-200'
              >
                <div className='flex flex-col items-center justify-center pt-5 pb-6 text-center'>
                  <Image
                    src={icon ?? imgUpload}
                    alt='upload'
                    height={45}
                    width={45}
                  />
                  {children ?? (
                    <Fragment>
                      <p className='mb-1 text-sm'>{text}</p>
                      <p className='text-xs text-muted-foreground'>{format}</p>
                      <p className='text-xs text-muted-foreground'>
                        {orientationText}
                      </p>
                    </Fragment>
                  )}
                </div>
                <input
                  id={`${formikName}-${slot.index}`}
                  type='file'
                  className='hidden'
                  accept={acceptedFormat}
                  onChange={e => handleFileChange(e, slot.index)}
                  {...rest}
                />
              </label>

              {slot.error && (
                <p className='text-red-500 text-xs'>{slot.error}</p>
              )}
            </div>
          ),
        )}
      </div>
    </div>
  );
};

export default MultiFileInput;
