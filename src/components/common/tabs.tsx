import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ISelectItems } from "./single-select-component";

interface CustomTabsProps {
  tabs: ISelectItems[];
  className?: string;
  tab: string;
  setTab: React.Dispatch<React.SetStateAction<string>>;
}
export function CustomTabs({ tabs, className, setTab, tab }: CustomTabsProps) {
  return (
    <Tabs defaultValue={tabs[0]?.value as string} value={tab} className="w-100">
      <TabsList className="rounded-2xl px-2">
        {tabs?.map(({ label, value }) => (
          <TabsTrigger
            value={value}
            key={value}
            className={`${className} rounded-2xl cursor-pointer px-3`}
            onClick={() => setTab(value)}
          >
            {label as string}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
