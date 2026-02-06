import Image from "next/image";
import logo from "@/public/assets/icons/loader-icon.svg";
const ScreenLoader = () => {
  return (
    <div className="fixed w-full h-full bg-white inset-0 flex justify-center items-center">
      <Image
        src={logo}
        alt="Home Servie Loader"
        className="animate-pulse"
        height={300}
        width={300}
      />
    </div>
  );
};

export default ScreenLoader;
