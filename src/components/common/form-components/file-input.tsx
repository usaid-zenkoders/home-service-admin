'use client';
import imgUpload from '@/../public/assets/icons/img-upload.svg';
import { useUploadFile } from '@/common/services/mutations/upload-file.mutation';
import { useUploadVideo } from '@/common/services/mutations/upload-video.mutation';
import { CustomFileInputProps } from '@/common/types/interfaces/common';
import Image from 'next/image';
import Papa from 'papaparse';
import React, { Fragment, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import ProgressUpload from '../upload-progressbar';

const videoValidation = ['mp4', 'mov', 'avi', 'mkv', 'wmv', 'flv', 'webm'];
const imgValidation = ['image/jpg', 'image/jpeg', 'image/png', 'image/gif'];
const docValidation = ['application/pdf', 'application/xml', 'text/xml'];

const FileInput: React.FC<Omit<CustomFileInputProps, 'value' | 'error'>> = ({
  setTemplateFields,
  setFieldTouched,
  orientationText,
  fileType,
  containerClass,
  acceptedFormat,
  setFieldValue,
  setFormFields,
  setFileName,
  formikName,
  helperText,
  className,
  exportKey,
  children,
  required,
  multiple,
  isStatic,
  format,
  label,
  icon,
  text,
  size,
  id,
  max,
  setParsingError,
  textClassName,
  ...rest
}) => {
  const [fileError, setFileError] = useState<string | null>(helperText ?? null);
  const [abortController, setAbortController] =
    useState<AbortController | null>(null);
  const [progress, setProgress] = useState(0);
  const [uploadingFileName, setUploadingFileName] = useState('');
  const [uploadingFileSize, setUploadingFileSize] = useState('');

  const { mutate: uploadFile, isPending: isFileUploadPending } =
    useUploadFile();
  const { mutate: uploadVideo, isPending: isVideoUploadPending } =
    useUploadVideo();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;

    setFieldTouched?.(formikName, true);

    if (max && files.length > Number(max)) {
      toast.error(`You can only upload up to ${max} files.`);
      return;
    }

    // Static mode (no upload)
    if (isStatic && setFormFields) {
      setFormFields(prev =>
        prev.map(field =>
          field.id === id
            ? { ...field, value: multiple ? files : files[0] }
            : field,
        ),
      );
      return;
    }

    // -------------------------
    // MULTIPLE FILES (BATCHED)
    // -------------------------
    if (multiple) {
      const validFiles: File[] = [];

      files.forEach((file, index) => {
        if (file.size > (size ?? 5) * 1024 * 1024) {
          setFileError(`File ${index + 1} exceeds ${size ?? 5}MB`);
          return;
        }

        if (
          !imgValidation.includes(file.type) &&
          !docValidation.includes(file.type)
        ) {
          setFileError('Unsupported file format.');
          return;
        }

        validFiles.push(file);
      });

      if (!validFiles.length) return;

      setUploadingFileName(`${validFiles.length} files`);
      setUploadingFileSize(
        `${validFiles.reduce((a, b) => a + b.size, 0) / (1024 * 1024)} MB`,
      );

      const formData = new FormData();
      validFiles.forEach(file => formData.append('files', file));
      const controller = new AbortController();
      setAbortController(controller);

      uploadFile(
        {
          files: formData,
          onProgress: setProgress,
          cancelToken: controller?.signal,
        },
        {
          onSuccess: data => {
            setTemplateFields?.(prev =>
              prev.map(field =>
                field.id === id ? { ...field, value: data?.urls } : field,
              ),
            );
            setAbortController(null);

            setFieldValue?.(formikName, data?.urls ?? []);
            setProgress(0);
          },
          onError: () => {
            setProgress(0);
            setAbortController(null);
          },
        },
      );

      return;
    }

    // -------------------------
    // SINGLE FILE
    // -------------------------
    const file = files[0];
    setFileName?.(file.name);
    setUploadingFileName(file.name);
    setUploadingFileSize(`${(file.size / (1024 * 1024)).toFixed(1)} MB`);

    // Video
    if (file.type.startsWith('video')) {
      if (!videoValidation.some(ext => file.type.endsWith(ext))) {
        setFileError('Unsupported video format.');
        return;
      }

      if (file.size > (size || 50) * 1024 * 1024) {
        setFileError(`Video must be less than ${size || '50'}MB`);
        return;
      }

      const controller = new AbortController();
      setAbortController(controller);

      const formData = new FormData();
      formData.append('video', file);

      uploadVideo(
        {
          files: formData,
          onProgress: setProgress,
          cancelToken: controller?.signal,
        },
        {
          onSuccess: data => {
            setTemplateFields?.(prev =>
              prev.map(field =>
                field.id === id ? { ...field, value: data?.video.url } : field,
              ),
            );
            setFieldValue?.(formikName, data?.video?.url);
            setAbortController(null);

            setProgress(0);
          },
          onError: () => {
            setProgress(0);
            setAbortController(null);
          },
        },
      );
      return;
    }

    // CSV
    if (exportKey) {
      Papa.parse(file, {
        header: true,
        complete: ({ data, meta }) => {
          const headers = meta.fields?.map(f => f.toLowerCase()) ?? [];

          const expectedKeys = Array.isArray(exportKey)
            ? exportKey
            : [exportKey];

          const missing = expectedKeys.filter(
            k => !headers.includes(k.toLowerCase()),
          );

          if (missing.length) {
            setFileError(`Missing column(s): ${missing.join(', ')}`);
            setParsingError?.(true);
            setFieldValue?.(formikName, []);
            return;
          }

          const parsed = data
            .map(row =>
              Object.keys(row as Record<string, string>).reduce(
                (acc, key) => {
                  acc[key.toLowerCase()] = (row as Record<string, string>)[key];
                  return acc;
                },
                {} as Record<string, string>,
              ),
            )
            .filter(row => Object.values(row).some(v => v?.trim()));

          if (!parsed.length) {
            setFileError('CSV file is empty');
            return;
          }

          if (Array.isArray(exportKey)) {
            const invalidRows: number[] = [];
            parsed.forEach((row, i) => {
              exportKey.forEach(k => {
                if (!row[k.toLowerCase()]?.trim()) {
                  invalidRows.push(i + 1);
                }
              });
            });

            if (invalidRows.length) {
              setFileError(
                `Missing required data in rows: ${invalidRows.slice(0, 5).join(', ')}`,
              );
              setParsingError?.(true);
              return;
            }

            exportKey.forEach(key => {
              setFieldValue?.(
                key === 'name' ? 'names' : key,
                parsed.map(r => r[key].trim()),
              );
            });
          } else {
            setFieldValue?.(
              formikName,
              parsed.map(r => r[exportKey.toLowerCase()]),
            );
          }

          setParsingError?.(false);
          setFileError(null);
        },
        error: ({ message }) => {
          setFileError(message);
          setParsingError?.(true);
        },
      });
      return;
    }

    // Regular image/doc upload
    if (
      (fileType === 'img' && !imgValidation.includes(file.type)) ||
      (fileType === 'doc' && !docValidation.includes(file.type))
    ) {
      setFileError('Unsupported file format.');
      return;
    }

    if (file.size > (size ?? 5) * 1024 * 1024) {
      setFileError(`File must be less than ${size ?? 5}MB`);
      return;
    }

    const controller = new AbortController();
    setAbortController(controller);
    const formData = new FormData();
    formData.append('files', file);

    uploadFile(
      {
        files: formData,
        onProgress: setProgress,
        cancelToken: controller?.signal,
      },
      {
        onSuccess: data => {
          setTemplateFields?.(prev =>
            prev.map(field =>
              field.id === id ? { ...field, value: data?.urls[0] } : field,
            ),
          );
          setFieldValue?.(formikName, data?.urls[0]);
          setProgress(0);
        },
        onError: () => {
          setProgress(0);
          setAbortController(null);
        },
      },
    );
  };

  useEffect(() => setFileError(helperText ?? null), [helperText]);

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <div className='flex gap-1'>
        <label className='text-sm'>{label}</label>
        {required && <span className='text-red-500'>*</span>}
      </div>

      {(isFileUploadPending || isVideoUploadPending) && progress > 0 ? (
        <ProgressUpload
          fileName={uploadingFileName}
          fileSize={uploadingFileSize}
          progress={progress}
          onCancel={() => {
            abortController?.abort();
            setProgress(0);
            setAbortController(null);
          }}
        />
      ) : (
        <div className='flex items-center justify-center w-full'>
          <label
            htmlFor={formikName}
            className={`${containerClass} flex flex-col items-center justify-center w-full h-64 border-dashed border rounded-lg cursor-pointer hover:bg-gray-100 duration-200`}
          >
            <div
              className={`flex flex-col items-center justify-center pt-5 pb-6 max-w-80 w-4/5 text-center ${textClassName && 'gap-2'}`}
            >
              <Image
                src={icon ?? imgUpload}
                alt='upload-icon'
                height={45}
                width={45}
              />
              {children ? (
                children
              ) : (
                <Fragment>
                  <p
                    className={`mb-1 text-sm whitespace-pre-line ${textClassName}`}
                  >
                    {text}
                  </p>
                  <p className='text-xs text-foreground-light dark:text-gray-400'>
                    {format}
                  </p>
                  <p className='text-xs text-foreground-light dark:text-gray-400'>
                    {orientationText}
                  </p>
                </Fragment>
              )}
            </div>
            <input
              id={formikName}
              type='file'
              className='hidden'
              size={size}
              onChange={handleFileChange}
              multiple={multiple}
              accept={acceptedFormat}
              name={formikName}
              {...rest}
              value={''}
            />
          </label>
        </div>
      )}

      {fileError && !isFileUploadPending && !isVideoUploadPending && (
        <p className='text-red-500 text-sm'>{fileError}</p>
      )}
    </div>
  );
};

export default FileInput;
