// "use client";

// import { Tabs, TabsList, TabsTrigger } from "@/src/components/ui/tabs";
// import { ISelectItems } from "./single-select-component";
// import { Skeleton } from "../ui/skeleton";
// import { useSearchParams, useRouter, usePathname } from "next/navigation";
// import { useEffect } from "react";

// interface CustomTabsProps {
//   tabs: ISelectItems[];
//   className?: string;
//   tabListClassName?: string;
//   tab: string;
//   setTab: React.Dispatch<React.SetStateAction<string>>;
//   isLoading?: boolean;
// }

// export function CustomTabs({
//   tabs,
//   className,
//   setTab,
//   tab,
//   tabListClassName,
//   isLoading,
// }: CustomTabsProps) {
//   const searchParams = useSearchParams();
//   const router = useRouter();
//   const pathname = usePathname();

//   const paramTab = searchParams.get("tab");
//   // Set initial tab from search param or fallback to first tab
//   useEffect(() => {
//     if (!tabs?.length) return;
//     const validParam = tabs.find((t) => t.value === paramTab);
//     if (paramTab && validParam) {
//       setTab(validParam?.value);
//     } else if (!tab) {
//       setTab(tabs[0].value as string);
//     }
//   }, [paramTab, tabs, setTab, tab]);

//   const handleChange = (value: string) => {
//     setTab(value);

//     const params = new URLSearchParams(searchParams.toString());
//     params.set("tab", value);

//     router.replace(`${pathname}?${params.toString()}`);
//   };

//   if (isLoading)
//     return (
//       <div className="flex gap-2 items-center">
//         {Array.from({ length: 4 }).map((_, index) => (
//           <Skeleton key={index} className="w-12 h-6 rounded-2xl px-2" />
//         ))}
//       </div>
//     );
//   return (
//     <Tabs value={tab || tabs[0]?.value} className="w-100">
//       <TabsList className={`rounded-2xl px-2 ${tabListClassName}`}>
//         {tabs?.map(({ label, value }) => (
//           <TabsTrigger
//             value={value}
//             key={value}
//             className={`${className} rounded-2xl cursor-pointer px-3`}
//             onClick={() => handleChange(value)}
//           >
//             {label as string}
//           </TabsTrigger>
//         ))}
//       </TabsList>
//     </Tabs>
//   );
// }

"use client";

import { Tabs, TabsList, TabsTrigger } from "@/src/components/ui/tabs";
import { ISelectItems } from "./single-select-component";
import { Skeleton } from "../ui/skeleton";
import { useSearchParams, useRouter, usePathname } from "next/navigation";

interface CustomTabsProps {
  tabs: ISelectItems[];
  className?: string;
  tabListClassName?: string;
  isLoading?: boolean;
  tab?: string;
  setTab?: React.Dispatch<React.SetStateAction<string>>;
}

export function CustomTabs({
  tabs,
  className,
  tabListClassName,
  isLoading,
  setTab,
  tab,
}: CustomTabsProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const paramTab = searchParams.get("tab");

  const isValidParam = tabs.some((t) => t.value === paramTab);

  const activeTab = paramTab && isValidParam ? paramTab : tabs[0]?.value;

  const handleChange = (value: string) => {
    if (tab) {
      setTab?.(value);
    } else {
      const params = new URLSearchParams(searchParams.toString());
      params.set("tab", value);
      router.replace(`${pathname}?${params.toString()}`);
    }
  };

  if (isLoading)
    return (
      <div className="flex gap-2 items-center">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} className="w-12 h-6 rounded-2xl px-2" />
        ))}
      </div>
    );
  return (
    <Tabs value={tab ? tab : activeTab} className="w-100">
      <TabsList className={`rounded-2xl px-2 ${tabListClassName}`}>
        {tabs.map(({ label, value }) => (
          <TabsTrigger
            key={value}
            value={value}
            className={`${className} rounded-2xl cursor-pointer px-3`}
            onClick={() => handleChange(value)}
          >
            {label}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
