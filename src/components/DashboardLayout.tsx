import { ReactNode } from "react";
import DashboardSidebar from "./DashboardSidebar";

const DashboardLayout = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen bg-muted/30">
    <DashboardSidebar />
    <main className="ml-64 min-h-screen p-8">
      {children}
    </main>
  </div>
);

export default DashboardLayout;
