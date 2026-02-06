'use client';

import cameraIcon from '@/../public/assets/icons/camera-icon.svg';
import editIcon from '@/../public/assets/icons/edit.svg';
import imgUpload from '@/../public/assets/icons/profile-upload.svg';
import { useUploadFile } from '@/common/services/mutations/upload-file.mutation';
import Image, { StaticImageData } from 'next/image';
import { useEffect, useRef, useState } from 'react';
import ProgressUpload from '../upload-progressbar';

interface IProps {
  setFieldTouched?: (field: string, value: boolean) => void;
  setFieldValue: (field: string, value: string) => void;
  acceptedFormat?: string;
  name: string;
  className?: string;
  error?: string;
  label?: string;
  value?: string;
  subText?: string;
  icon?: StaticImageData;
  hideEditIcon?: boolean;
  loaderClassName?: string;
  disabled?: boolean;
  isGraphicsMode?: boolean;
}

const ProfileUploader: React.FC<IProps> = ({
  setFieldTouched,
  acceptedFormat,
  setFieldValue,
  className,
  value,
  error,
  label,
  name,
  subText,
  icon,
  hideEditIcon,
  disabled,
  isGraphicsMode,
  ...rest
}) => {
  const [fileError, setFileError] = useState<string | null>(error ?? null);
  const [progress, setProgress] = useState(0);
  const [fileName, setFileName] = useState('');
  const [fileSize, setFileSize] = useState('');
  const abortController = useRef<AbortController | null>(null);

  const { mutate: uploadFile } = useUploadFile();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = ''; // allow re-upload same file
    if (!file) return;

    setFieldTouched?.(name, true);

    if (file.size > 5 * 1024 * 1024) {
      setFileError('Image must be less than 5MB');
      return;
    }

    if (!['image/png', 'image/jpg', 'image/jpeg'].includes(file.type)) {
      setFileError(
        'Unsupported file format. Please upload PNG, JPG or JPEG files only.',
      );
      return;
    }

    setFileError(null);
    setFileName(file.name);
    setFileSize(`${(file.size / (1024 * 1024)).toFixed(1)} MB`);
    setProgress(0);

    const formData = new FormData();
    formData.append('files', file);

    const controller = new AbortController();
    abortController.current = controller;

    uploadFile(
      {
        files: formData,
        onProgress: setProgress,
        cancelToken: controller.signal,
      },
      {
        onSuccess(data) {
          setFieldValue(name, data.urls[0]);
          setProgress(0);
          abortController.current = null;
        },
        onError(err) {
          if (err?.name !== 'CanceledError') {
            setFileError('Upload failed');
          }
          setProgress(0);
          abortController.current = null;
        },
      },
    );
  };

  useEffect(() => {
    setFileError(error ?? null);
  }, [error]);

  return (
    <div className={`flex flex-col gap-2 ${className ?? ''}`}>
      {progress > 0 ? (
        <ProgressUpload
          fileName={fileName}
          fileSize={fileSize}
          progress={progress}
          onCancel={() => {
            abortController.current?.abort();
            abortController.current = null;
            setProgress(0);
          }}
        />
      ) : (
        <div className='flex items-center justify-center w-full'>
          {' '}
          <label
            htmlFor={name}
            className={`flex flex-col items-center justify-center w-full h-full ${!disabled && 'cursor-pointer'}`}
          >
            {' '}
            {label && <p className=' mb-2'>{label}</p>}{' '}
            {value ? (
              <div className='relative'>
                <Image
                  src={(value as string) ?? ''}
                  alt='profile'
                  height={130}
                  className='object-cover rounded-full h-[130px] w-[130px] '
                  width={130}
                />
                {!hideEditIcon && (
                  <div className='w-7 h-7 absolute flex justify-center items-center rounded-full bg-white !right-1.5 bottom-1.5'>
                    {' '}
                    <div className='w-5 h-5 rounded-full bg-[#E9EDEE] flex justify-center items-center'>
                      {' '}
                      <Image
                        className='h-[15px] w-[15px]'
                        src={editIcon}
                        alt='profile'
                        height={15}
                        width={15}
                      />{' '}
                    </div>{' '}
                  </div>
                )}{' '}
              </div>
            ) : (
              <div
                className={`flex flex-col items-center justify-center pt-5 pb-6 max-w-80 text-center h-[130px] rounded-full w-[130px] ${!disabled && 'cursor-pointer'} ${!isGraphicsMode ? ' bg-gray-100' : 'bg-transparent '} duration-200 relative`}
              >
                {icon ? (
                  <div
                    className={`flex ${!isGraphicsMode && 'flex-col'} gap-2 items-center min-w-[200px]`}
                  >
                    <Image
                      alt='upload-icon'
                      src={icon ?? imgUpload}
                      height={100}
                      width={100}
                      className='border border-gray-200 rounded-full'
                    />
                    <p
                      className={`text-sm text-foreground-light w-full ${isGraphicsMode && 'min-w-fit '}`}
                    >
                      <span className='text-primary font-semibold'>
                        Click here
                      </span>{' '}
                      to upload avatar{' '}
                    </p>{' '}
                  </div>
                ) : (
                  <Image
                    alt='upload-icon'
                    src={imgUpload}
                    height={45}
                    width={45}
                  />
                )}
                {!icon && (
                  <Image
                    className='absolute right-0 bottom-0'
                    alt='upload-icon'
                    src={cameraIcon}
                    height={45}
                    width={45}
                  />
                )}
              </div>
            )}
            <input
              id={name}
              type='file'
              className='hidden z-50'
              onChange={handleFileChange}
              accept={acceptedFormat}
              name={name}
              disabled={disabled}
              {...rest}
            />{' '}
          </label>{' '}
        </div>
      )}

      {fileError && progress === 0 && (
        <p className='text-red-500 text-sm text-center'>{fileError}</p>
      )}
      {subText && <p className='text-sm text-muted-foreground'>{subText}</p>}
    </div>
  );
};

export default ProfileUploader;
