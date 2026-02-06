import React from "react";
import { ChildrenProps } from "../../types/interfaces/common";
import Image from "next/image";
import vector from "@/public/assets/icons/logo-vector.svg";
const Layout: React.FC<ChildrenProps> = ({ children }) => {
  return (
    <div className="min-h-dvh max-w-screen w-full overflow-x-hidden relative flex bg-secondary sm:bg-[linear-gradient(20deg,#D3E0FF_20%,#f2f2f2_50%,#D3E0FF_100%)]">
      <div className="min-h-dvh flex-1">{children}</div>
      <Image
        src={vector}
        alt="Logo Vector"
        className="hidden sm:block absolute bottom-0 "
      />
    </div>
  );
};

export default Layout;
