// import play from '@/../public/assets/icons/play.svg';
// import { useUploadFile } from '@/common/services/mutations/upload-file.mutation';
// import { CustomFileInputProps } from '@/common/types/interfaces/common';
// import Image from 'next/image';
// import Papa from 'papaparse';
// import React, { Fragment, useEffect, useState } from 'react';
// import { MoonLoader } from 'react-spinners';
// import { customToast } from '@/lib/toast';

// const VideoInput: React.FC<CustomFileInputProps> = ({
//   setFieldTouched,
//   orientationText,
//   acceptedFormat,
//   setFieldValue,
//   setFormFields,
//   setTemplateFields,
//   formikName,
//   helperText,
//   className,
//   exportKey,
//   children,
//   required,
//   isStatic,
//   format,
//   label,
//   icon,
//   text,
//   size,
//   id,
//   ...rest
// }) => {
//   const [fileError, setFileError] = useState<string | null>(helperText ?? null);

//   const { mutate: uploadFile, isPending: isFileUploadPending } =
//     useUploadFile();

//   const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     const file = event.target.files?.[0] || null;

//     if (isStatic && setFormFields) {
//       setFormFields(prev =>
//         prev.map(field =>
//           field.id === id ? { ...field, value: file } : field,
//         ),
//       );
//       return;
//     }

//     if (setTemplateFields) {
//       setFileError(null);
//       const formData = new FormData();
//       formData.append('files', file || '');
//       uploadFile(formData, {
//         onSuccess(data) {
//           setTemplateFields(prev =>
//             prev.map(field =>
//               field.id === id ? { ...field, value: data?.urls[0] } : field,
//             ),
//           );
//         },
//       });
//       return;
//     }

//     if (setFieldTouched) setFieldTouched(formikName, true);

//     if (!file) {
//       setFileError('No file selected');
//       return;
//     }

//     if (!Array.isArray(exportKey)) {
//       Papa.parse(file, {
//         header: true,
//         complete: ({ data }) => {
//           const emailList = data
//             .map(item => (item as Record<string, string>)[exportKey ?? 'email'])
//             .filter((email: string) => email);

//           if (!emailList.length) {
//             const upperCase = `${exportKey?.charAt(0)?.toUpperCase()}${exportKey?.slice(1)}`;
//             setFileError(`${upperCase}'s column is not found`);
//             return;
//           }
//           setFieldValue?.(formikName, emailList);
//           customToast('File uploaded successfully');
//           setFileError(null);
//         },
//         error: ({ message }) => setFileError(message),
//       });
//       return;
//     }

//     if (file.size > (size ?? 25) * 1024 * 1024) {
//       setFileError?.(`Image must be less than ${size ?? '25'}MB`);
//       event.target.value = '';
//       return;
//     }

//     if (file && file.type !== 'video/mp4') {
//       setFileError('Unsupported file format. Please upload MP4 files only.');
//       return;
//     }

//     setFileError(null);
//     const formData = new FormData();
//     formData.append('files', file || '');
//     uploadFile(formData, {
//       onSuccess(data) {
//         setFieldValue(formikName, data?.urls[0]);
//       },
//     });
//   };

//   useEffect(() => setFileError(helperText ?? null), [helperText]);

//   return (
//     <div className={`flex flex-col gap-2 ${className}`}>
//       <div className='flex gap-1'>
//         <label className='text-sm'>{label}</label>
//         {required && <span className='text-red-500'>*</span>}
//       </div>
//       {isFileUploadPending ? (
//         <div className='w-full flex justify-center h-[200px] items-center'>
//           <MoonLoader size={40} />
//         </div>
//       ) : (
//         <div className='flex items-center justify-center w-full'>
//           <label
//             htmlFor={formikName}
//             className='flex flex-col items-center justify-center w-full h-64 border-dashed border rounded-lg cursor-pointer hover:bg-gray-100 duration-200'
//           >
//             <div className='flex flex-col items-center justify-center pt-5 pb-6 max-w-80 w-4/5 text-center'>
//               <Image
//                 src={icon ?? play}
//                 alt='upload-icon'
//                 height={45}
//                 width={45}
//               />
//               {children ? (
//                 children
//               ) : (
//                 <Fragment>
//                   <p className='mb-1 text-sm whitespace-pre'>{text}</p>
//                   <p className='text-xs text-foreground-light dark:text-gray-400'>
//                     {format}
//                   </p>
//                   <p className='text-xs text-foreground-light dark:text-gray-400'>
//                     {orientationText}
//                   </p>
//                 </Fragment>
//               )}
//             </div>
//             <input
//               id={formikName}
//               type='file'
//               className='hidden'
//               size={size}
//               onChange={handleFileChange}
//               accept={acceptedFormat}
//               name={formikName}
//               {...rest}
//             />
//           </label>
//         </div>
//       )}

//       {fileError && !isFileUploadPending && (
//         <p className='text-red-500 text-sm'>{fileError}</p>
//       )}
//     </div>
//   );
// };

// export default VideoInput;
