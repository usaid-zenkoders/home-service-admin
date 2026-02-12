import { StaticImageData } from "next/image";

import hvacIcon from "@/public/assets/icons/hvac.svg";
import plumbingIcon from "@/public/assets/icons/plumbing.svg";
import electricalIcon from "@/public/assets/icons/electrical.svg";
import lightingIcon from "@/public/assets/icons/lighting_finishes.svg";
import appliancesIcon from "@/public/assets/icons/appliances.svg";
import avIcon from "@/public/assets/icons/av.svg";
import snowmeltIcon from "@/public/assets/icons/sunrise.svg";
import irrigationIcon from "@/public/assets/icons/fountain.svg";

type System = {
  title: string;
  icon: StaticImageData;
};

export const BASE_SYSTEMS_CONST: System[] = [
  {
    title: "HVAC",
    icon: hvacIcon,
  },
  {
    title: "Plumbing",
    icon: plumbingIcon,
  },
  {
    title: "Electrical",
    icon: electricalIcon,
  },
  {
    title: "Lighting & Finishes",
    icon: lightingIcon,
  },
  {
    title: "Appliances",
    icon: appliancesIcon,
  },
  {
    title: "AV",
    icon: avIcon,
  },
  {
    title: "Snowmelt",
    icon: snowmeltIcon,
  },
  {
    title: "Irrigation",
    icon: irrigationIcon,
  },
];

export interface Item {
  id: string;
  image: string;
}
export interface ServiceProvider {
  id: string;
  profilePicture?: string | StaticImageData;
  name: string;
}
export type ServiceLog = {
  name: string;
  subCategory: string;
  items: Item[];
  comments: string;
  date: string;
  provider: ServiceProvider;
};

export const DUMMY_SERVICE_LOGS: ServiceLog[] = [
  {
    name: "Circulator pump service required",
    subCategory: "Boiler",
    items: [
      { id: "1", image: "https://i.pravatar.cc/150?img=1" },
      { id: "2", image: "https://i.pravatar.cc/150?img=2" },
      { id: "3", image: "https://i.pravatar.cc/150?img=3" },
    ],
    comments: "The boiler pressure gauge is reading inconsistently.",
    date: "13 Dec 2026",
    provider: {
      id: "p1",
      name: "Michael Brown",
    },
  },
  {
    name: "Radiator bleeding necessary",
    subCategory: "Glycol Feeder",
    items: [
      { id: "4", image: "https://i.pravatar.cc/150?img=4" },
      { id: "5", image: "https://i.pravatar.cc/150?img=5" },
    ],
    comments: "Air trapped in radiators causing uneven heating.",
    date: "16 Dec 2026",
    provider: {
      id: "p2",
      name: "Ashley Garcia",
    },
  },
  {
    name: "Boiler inspection scheduled",
    subCategory: "Zone Valves",
    items: [],
    comments: "Routine inspection for winter readiness.",
    date: "15 Dec 2026",
    provider: {
      id: "p3",
      name: "David Wilson",
    },
  },
  {
    name: "Thermostat calibration needed",
    subCategory: "Thermostats",
    items: [],
    comments: "Temperature mismatch reported by homeowner.",
    date: "14 Dec 2026",
    provider: {
      id: "p4",
      name: "Sarah Davis",
    },
  },
  {
    name: "Heat exchanger maintenance due",
    subCategory: "Hot Water Heater",
    items: [{ id: "6", image: "https://i.pravatar.cc/150?img=6" }],
    comments: "Preventive cleaning recommended.",
    date: "17 Dec 2026",
    provider: {
      id: "p5",
      name: "Emily Johnson",
    },
  },
  {
    name: "Furnace filter replacement overdue",
    subCategory: "Control Board Model",
    items: [
      { id: "7", image: "https://i.pravatar.cc/150?img=7" },
      { id: "8", image: "https://i.pravatar.cc/150?img=8" },
      { id: "9", image: "https://i.pravatar.cc/150?img=9" },
      { id: "10", image: "https://i.pravatar.cc/150?img=10" },
    ],
    comments:
      "Dust accumulation reducing airflow efficiency.Dust accumulation reducing airflow efficiency.Dust accumulation reducing airflow efficiency.",
    date: "12 Dec 2026",
    provider: {
      id: "p6",
      name: "John Smith",
    },
  },
];
