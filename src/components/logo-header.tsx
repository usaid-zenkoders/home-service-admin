import Image from "next/image";
import logo from "@/public/assets/icons/home-service-logo.svg";
export const LogoHeader = () => (
  <div className="flex gap-2 items-center">
    <Image src={logo} alt="Logo" />
    <h1 className="font-semibold">Home Service</h1>
  </div>
);
