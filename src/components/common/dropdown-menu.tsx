import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@radix-ui/react-dropdown-menu";
import Image, { StaticImageData } from "next/image";

interface item {
  title: string;
  icon?: StaticImageData;
  onClick?: () => void;
}

interface IProps {
  trigger: React.ReactNode;
  items?: Array<item>;
  isExhibitorCard?: boolean;
  otherStyles?: string;
  triggerClassName?: string;
  textStyle?: string;
}

export const Dropdown: React.FC<IProps> = ({
  trigger,
  items,
  otherStyles,
  triggerClassName,
}) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={`cursor-pointer outline-none! ${triggerClassName}`}
      >
        {trigger}
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className={` bg-white border-b flex flex-col rounded-lg shadow-lg px-3 absolute -left-20 top-2 ${otherStyles}`}
      >
        {items?.map(({ icon, onClick, title }, index) => (
          <DropdownMenuItem
            key={index}
            onClick={onClick}
            className={`flex cursor-pointer items-center gap-x-2 py-2 text-black text-sm font-normal outline-none! ${title.includes("Delete") && "text-red-500"}`}
          >
            {icon && <Image src={icon} width={18} alt={title} height={18} />}
            {title}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default Dropdown;
