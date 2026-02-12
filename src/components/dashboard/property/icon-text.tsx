import Image, { StaticImageData } from "next/image";

interface ITextWithIconProps {
  icon?: StaticImageData;
  text?: string;
  defaultText: string;
  className?: string;
  profile?: StaticImageData | string;
  isLocation?: boolean;
}

export const TextWithIcon = ({
  icon,
  text,
  defaultText,
  className,
  profile,
  isLocation,
}: ITextWithIconProps) => {
  return (
    <div className="flex gap-1 items-center  min-w-fit">
      {isLocation ? (
        <a
          className="cursor-pointer"
          href={`https://www.google.com/maps/search/?api=1&query=${text}`}
          target="_blank"
        >
          {icon && <Image src={icon} alt={text ?? defaultText} />}
        </a>
      ) : (
        icon && <Image src={icon} alt={text ?? defaultText} />
      )}
      {profile && (
        <Image
          src={profile}
          alt={text ?? defaultText}
          className="aspect-square rounded-full w-4 h-4"
        />
      )}

      <p className={`${className} text-[13px] sm:text-sm truncate`}>
        {text ?? defaultText}
      </p>
    </div>
  );
};
