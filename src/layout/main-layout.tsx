import { Navigate, Outlet } from "react-router-dom";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import Cookies from "js-cookie";
import { AppSidebar } from "./navbar";

export const MainLayout = () => {
  const token = Cookies.get("token");
  const role = Cookies.get("role");

  if (!token || !role) {
    return <Navigate replace to={"/"} />;
  }

  return (
    <SidebarProvider>
      {/* @ts-ignore */}
      <AppSidebar role={role} />
      <main className="flex-1">
        <div className="border-b">
          <div className="p-4">
            <SidebarTrigger />
          </div>
        </div>
        <div className="p-4 md:p-6">
          <Outlet />
        </div>
      </main>
    </SidebarProvider>
  );
};
