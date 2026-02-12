import Image, { StaticImageData } from "next/image";
import dummyAvatar from "@/public/assets/icons/dummy-avatar.svg";
type IUserDetailsAvatarProps = {
  image?: string | StaticImageData;
  name: string;
  email?: string;
};

const UserDetailsAvatar = ({ image, name, email }: IUserDetailsAvatarProps) => {
  return (
    <div className="flex items-center gap-2">
      <Image
        src={image || dummyAvatar}
        alt="recepient icon"
        height={40}
        width={40}
        className="rounded-full aspect-square"
      />
      {email ? (
        <div className="flex flex-col">
          <p className=" capitalize">{name || "N/A"}</p>
          <p className="text-foreground-light">{email || "N/A"}</p>
        </div>
      ) : (
        <p className="capitalize pr-10 md:pr-0  ">{name || "N/A"}</p>
      )}
    </div>
  );
};
export default UserDetailsAvatar;
