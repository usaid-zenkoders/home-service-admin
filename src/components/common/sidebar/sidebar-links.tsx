import React from "react";
import Link from "next/link";
import { cn } from "@/src/lib/utils";
import { SidebarMenuItem, SidebarMenuButton } from "../../ui/sidebar";
import { SidebarLinksProps } from "@/src/types/interfaces/sidebar";
export const SidebarLinks = React.memo(
  ({ items, pathname, setOpenMobile }: SidebarLinksProps) => {
    return items.map(({ Icon, title, url }) => {
      const linkPath = url;
      const lastSegment = linkPath.split("/").pop();
      const isActive = pathname.includes(lastSegment || "");

      return (
        <SidebarMenuItem onClick={() => setOpenMobile(false)} key={title}>
          <SidebarMenuButton
            className={cn(
              "hover:bg-[#1F58EA1A] hover:text-primary",
              "text-[16px]",
              isActive
                ? "bg-secondary-light/60 border border-secondary-light/80 text-black"
                : "bg-transparent",
            )}
            asChild
          >
            <Link href={linkPath}>
              <div className="flex items-center gap-x-3">
                <Icon active={isActive} size={22} />
                <span
                  className={`${isActive ? "text-black" : "text-[#51595A]"}`}
                >
                  {title}
                </span>
              </div>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      );
    });
  },
);

SidebarLinks.displayName = "SidebarLinks";
