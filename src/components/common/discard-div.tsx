import deleteIcon from "@/public/assets/icons/trash.svg";
import Image, { StaticImageData } from "next/image";
import { Dispatch, FC, SetStateAction } from "react";
import { Button } from "../ui/button";

export interface DiscardDivProps {
  setOpenModal: Dispatch<SetStateAction<boolean>>;
  title?: string;
  subText?: string;
  confirmBtnText?: string;
  isPending?: boolean;
  onClick?: () => void;
  icon?: StaticImageData;
  cancelBtnText?: string;
  onCancelClick?: () => void;
  dynamicText?: string;
  btnClassName?: string;
}

const DiscardDiv: FC<DiscardDivProps> = ({
  setOpenModal,
  title,
  subText,
  confirmBtnText,
  isPending,
  onClick,
  icon,
  cancelBtnText,
  onCancelClick,
  dynamicText,
  btnClassName,
}) => {
  return (
    <div className="flex flex-col items-center  gap-4">
      <Image
        src={icon ?? deleteIcon}
        alt="discard-icon"
        width={70}
        height={70}
      />
      <div className="w-full text-center">
        <p className="font-semibold text-2xl">{title}</p>

        {dynamicText ? (
          <p className="my-2 text-foreground-extra-light">
            {subText?.split(dynamicText).map((part, index, arr) => (
              <span key={index}>
                {part}
                {index < arr.length - 1 && (
                  <span className="font-semibold text-[#363636]">
                    {dynamicText}
                  </span>
                )}
              </span>
            ))}
          </p>
        ) : (
          <p className="text-foreground-extra-light my-2">{subText}</p>
        )}
      </div>
      <div
        className={`flex w-full justify-end items-center gap-4 ${btnClassName}`}
      >
        <Button
          type="button"
          className={`border border-gray-200 font-medium bg-white text-black  hover:bg-white rounded-lg ${btnClassName && "flex-1"} `}
          onClick={onCancelClick ? onCancelClick : () => setOpenModal(false)}
          disabled={isPending}
        >
          {cancelBtnText}
        </Button>
        <Button
          variant={"destructive"}
          type="submit"
          onClick={onClick}
          isLoading={isPending}
          className={`rounded-lg  ${btnClassName && "flex-1"}`}
        >
          {confirmBtnText}
        </Button>
      </div>
    </div>
  );
};

export default DiscardDiv;
