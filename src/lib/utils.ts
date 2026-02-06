import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import toast from "react-hot-toast";

export const cn = (...inputs: ClassValue[]) => {
  return twMerge(clsx(inputs));
};
// utils/language-to-country.ts
export const languageToCountryMap: Record<string, string> = {
  en: "US",
  es: "ES",
  fr: "FR",
  de: "DE",
  it: "IT",
  pt: "PT",
  ar: "SA",
  zh: "CN",
  ja: "JP",
  ru: "RU",
};

export const capitalize = (s: string) => {
  if (typeof s !== "string") return "";
  return s.charAt(0).toUpperCase() + s.slice(1);
};
export const toLowerCase = (s: string) => {
  if (typeof s !== "string") return "";
  return s.charAt(0).toLowerCase() + s.slice(1);
};

export const myImageLoader = ({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}) => {
  return `https://cdn.example.com/${src}?w=${width}&q=${quality || 75}`;
};

export const showToast = (message: string) => {
  return toast.success(message, {
    iconTheme: { primary: "#166DFB", secondary: "white" },
    style: {
      background: "white",
      textWrap: "wrap",
      fontFamily: "var(--font-sf-pro-display), var(--font-dm-sans), sans-serif",
      letterSpacing: "0.2px",
      transform: "translateZ(0)",
    },
  });
};
