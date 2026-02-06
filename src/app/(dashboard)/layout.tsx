import { AppSidebar } from "@/src/components/common/sidebar/app-sidebar";
import { SidebarProvider, SidebarTrigger } from "@/src/components/ui/sidebar";
import { ChildrenProps } from "@/src/types/interfaces/common";

const DashboardLayout = ({ children }: ChildrenProps) => {
  return (
    <SidebarProvider>
      <SidebarTrigger />
      <AppSidebar />
      <main className="w-full">
        <div className="pr-7 pl-0 md:px-6">{children}</div>
      </main>
    </SidebarProvider>
  );
};

export default DashboardLayout;
