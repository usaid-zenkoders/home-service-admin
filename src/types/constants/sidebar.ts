import ClientIcon from "@/src/assets/svgs/sidebar-icons/client";
import { SidebarItem } from "../interfaces/sidebar";
import PropertyIcon from "@/src/assets/svgs/sidebar-icons/property";
import ServiceProviderIcon from "@/src/assets/svgs/sidebar-icons/service-provider";
import ServiceCompanyIcon from "@/src/assets/svgs/sidebar-icons/service-company";
import SystemSettingsIcon from "@/src/assets/svgs/sidebar-icons/systems-settings";

export const SIDEBAR_LINKS: SidebarItem[] = [
  {
    title: "Properties",
    url: "/properties",
    Icon: PropertyIcon,
  },
  {
    title: "Clients",
    url: "/clients",
    Icon: ClientIcon,
  },
  {
    title: "Service Providers",
    url: "/service-providers",
    Icon: ServiceProviderIcon,
  },
  {
    title: "Service Companies",
    url: "/service-companies",
    Icon: ServiceCompanyIcon,
  },
  {
    title: "Systems Settings",
    url: "/system-settings",
    Icon: SystemSettingsIcon,
  },
];
