
import { Outlet } from "react-router";
import { DashboardSidebar } from "./dashboard.sidebar";
import { DashboardTopBar } from "./dashboard.topbar";
import { useSideBar } from "@/context/sidebar.context";

export function DashboardLayout() {
  const { setIsOpen } = useSideBar()
  return (
    <div className="fixed inset-0 flex overflow-hidden bg-background">

      {/* Sidebar */}
      <DashboardSidebar />

      {/* Main area */}
      <main className="flex min-w-0 flex-1 flex-col overflow-hidden" >

        {/* Fixed Topbar */}
        <DashboardTopBar />

        {/* Only scrollable area */}
        <section onClick={() => setIsOpen(false)} className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden">
          <Outlet />
        </section>

      </main>
    </div>
  );
}
