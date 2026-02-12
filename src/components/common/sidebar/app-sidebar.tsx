"use client";
import { CircleX } from "lucide-react";
import logo from "@/public/assets/icons/home-service-logo.svg";

import Image from "next/image";
// import Link from 'next/link';
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SidebarLinks } from "./sidebar-links";
import logout from "@/public/assets/icons/logout.svg";
import { cn } from "@/src/lib/utils";

import {
  Sidebar,
  useSidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "../../ui/sidebar";
import { SIDEBAR_LINKS } from "@/src/types/constants/sidebar";
import { ROUTES } from "@/src/types/constants/routes";
import { deleteCookie } from "cookies-next";
import { useState } from "react";
import ChangeServerUrlModal from "../modals/change-server-url-modal";

export function AppSidebar() {
  const pathname = usePathname();
  const { toggleSidebar, setOpenMobile } = useSidebar();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    deleteCookie("accessToken");
    window.location.href = "/login";
  };

  return (
    <Sidebar
      variant="sidebar"
      collapsible="offcanvas"
      className="flex-col justify-between border-r"
    >
      <SidebarContent>
        <div className="lg:hidden flex items-center justify-end w-full pl-2">
          <CircleX onClick={toggleSidebar} />
        </div>
        <SidebarGroup>
          <SidebarGroupLabel className="flex flex-col justify-center lg:h-22.5 h-12.5 ">
            <div className="flex justify-start items-center w-full">
              <Link href={ROUTES.DASHBOARD.PROPERTIES} prefetch={false}>
                <div className="flex gap-2 items-center">
                  <Image
                    src={logo}
                    alt="logo"
                    className="cursor-pointer"
                    width={34}
                    height={20}
                  />
                  <div className="flex justify-between  items-center gap-4 ">
                    <h1 className="font-medium text-lg mt-1 text-black">
                      Home Service
                    </h1>
                    {/* <h1
                      className="text-sm bg-gray-100 p-1 text-primary mt-1 rounded-sm"
                      onClick={() => setOpen(true)}
                    >
                      Switch Server
                    </h1> */}
                  </div>
                </div>
              </Link>
            </div>
          </SidebarGroupLabel>
          <hr className="w-full mb-2" />
          <SidebarGroupContent className="px-2 overflow-y-auto sm:min-h-[80dvh] min-h-[75dvh]">
            <SidebarMenu>
              <SidebarLinks
                items={SIDEBAR_LINKS}
                pathname={pathname}
                setOpenMobile={setOpenMobile}
              />
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarGroup>
        <SidebarGroupContent className="px-2 bg-[#fafafa00] ">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                className={cn(
                  "text-[16px] font-normal cursor-pointer hover:bg-[#fafafa00]   ",
                )}
              >
                <div
                  className="flex items-center gap-3 mb-6 "
                  onClick={handleLogout}
                >
                  <Image src={logout} alt={"Logout"} width={22} height={22} />
                  <span className="text-[#51595A]">Logout</span>
                </div>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
      <ChangeServerUrlModal openModal={open} setOpenModal={setOpen} />
    </Sidebar>
  );
}
