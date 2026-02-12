// import DynamicModal from '@/common/components/modals/dynamic-modal';
// import { SuccessModalProps } from '@/common/types/interfaces/common';
// import { Button } from '@/components/ui/button';
// import Image from 'next/image';
// import { FC } from 'react';
// import tick from '@/../public/assets/icons/tick-circle-rounded.svg';
// import { useMainTranslations } from '@/language';

// const SuccessModal: FC<SuccessModalProps> = ({ ...props }) => {
//   const t = useMainTranslations();
//   return (
//     <DynamicModal
//       openModal={props.openModal}
//       setOpenModal={props.setOpenModal}
//       className={`w-max flex flex-col items-center ${props.className}`}
//       preventAutoClosing={props.preventAutoClosing}
//     >
//       <div className='flex flex-col items-center  gap-4'>
//         <Image
//           src={props.img ?? tick}
//           alt='tick'
//           height={100}
//           width={100}
//         />
//         <div className={`space-y-4 ${props.className}`}>
//           {props.text && (
//             <p className='text-center text-lg sm:text-2xl font-medium'>
//               {t(props.text)}
//               {props.dynamicText && (
//                 <span className='text-primary'>{` ${props.dynamicText}`}</span>
//               )}
//             </p>
//           )}
//           <p className='text-center text-foreground-light'>{props.subText}</p>
//         </div>
//         <Button
//           className='w-full sm:p-6 sm:text-base text-xs'
//           onClick={props.onClick}
//         >
//           {props.btnText}
//         </Button>
//       </div>
//     </DynamicModal>
//   );
// };

// export default SuccessModal;
