import { JSX } from "react";

export type SidebarItem = {
  Icon: ({ active, size }: IconProps) => JSX.Element;
  title: string;
  url: string;
};

export type SidebarLinksProps = {
  items: SidebarItem[];
  pathname: string;
  setOpenMobile: (open: boolean) => void;
};

export interface IconProps {
  active: boolean;
  size: number;
}
