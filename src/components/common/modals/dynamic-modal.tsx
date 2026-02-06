"use client";
// react imports
import { Dispatch, FC, SetStateAction } from "react";

import {
  DialogHeader,
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "../../ui/dialog";

export interface DynamicModalProps {
  title: string;
  disabled?: boolean;
  subText?: string;
  className?: string;
  children?: React.ReactNode;
  onClick?: () => void;
  openModal: boolean;
  setOpenModal: Dispatch<SetStateAction<boolean>>;
  isRequired?: boolean;
  isFooter?: boolean;
  submitBtnText?: string;
  preventAutoClosing?: boolean;
  disableFooterCancelBtn?: boolean;
  showCancelIcon?: boolean;
  stepsLength?: number;
  currentStep?: number;
  setCurrentStep?: Dispatch<SetStateAction<number>>;
  showBackButton?: boolean;
}

/**
 *
 *
 * @param param0
 * @returns
 */
const DynamicModal: FC<DynamicModalProps> = ({
  title,
  subText,
  children,
  openModal,
  setOpenModal,
  className,
  isRequired,
  stepsLength,
  preventAutoClosing,
  currentStep,
  setCurrentStep,
  showBackButton,
  // showCancelIcon,
}) => {
  return (
    <Dialog open={openModal} onOpenChange={setOpenModal}>
      <DialogContent
        className={`w-max flex flex-col bg-white max-h-[95dvh] overflow-y-auto ${className}`}
        onInteractOutside={(e) => {
          if (preventAutoClosing) e.preventDefault();
        }}
        onEscapeKeyDown={(e) => {
          e.preventDefault();
        }}
      >
        <DialogHeader>
          <DialogTitle className="text-start">
            {showBackButton && currentStep && currentStep > 1 && (
              <ArrowLeft
                className="text-[#25292A] mb-4 cursor-pointer"
                onClick={() => {
                  if (currentStep) {
                    if (currentStep > 0) {
                      setCurrentStep?.(currentStep - 1);
                    }
                  }
                }}
              />
            )}
            <div className="flex justify-between">
              <div className="flex justify-between items-center  w-full">
                <p className="sm:text-2xl wrap-break-words  pr-4 font-medium">
                  {title}
                  {isRequired && <span className="text-red-500">*</span>}
                </p>

                {stepsLength && (
                  <StepHelper
                    totalSteps={stepsLength}
                    currentStep={currentStep ?? 1}
                    onStepChange={setCurrentStep}
                  />
                )}
              </div>
              {/* {showCancelIcon && (
                <Image
                  src={cancelIcon}
                  width={20}
                  height={20}
                  className="cursor-pointer"
                  onClick={() => {
                    setOpenModal(false);
                  }}
                  alt="Cancel"
                />
              )} */}
            </div>

            {subText && (
              <DialogDescription className=" text-sm">
                {subText}
              </DialogDescription>
            )}
          </DialogTitle>
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  );
};

export default DynamicModal;

import { cn } from "@/src/lib/utils";
import { ArrowLeft } from "lucide-react";

interface StepHelperProps {
  totalSteps: number;
  currentStep: number;
  onStepChange?: (step: number) => void;
  className?: string;
}

const StepHelper: FC<StepHelperProps> = ({
  totalSteps,
  currentStep,
  onStepChange,
  className,
}) => {
  console.log("current", currentStep);
  return (
    <div className={cn("flex gap-1 sm:gap-2", className)}>
      {Array.from({ length: totalSteps }).map((_, index) => {
        const stepNumber = index + 1;
        const isFilled = stepNumber <= currentStep;

        return (
          <div
            key={index}
            className={cn(
              "h-0.75 w-10 transition-colors cursor-pointer",
              isFilled ? "bg-primary" : "bg-gray-200",
            )}
            onClick={() => onStepChange?.(stepNumber)}
          />
        );
      })}
    </div>
  );
};
