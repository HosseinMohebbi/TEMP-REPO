import { Suspense } from "react";
import Sidebar from "@/presentation/Panel/Sidebar";
import SidebarWrapper from "@/presentation/Panel/Sidebar/SidebarWrapper";

export default function PanelLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen">
      <Suspense fallback={<Sidebar />}>
        <SidebarWrapper>
          <Sidebar />
        </SidebarWrapper>
      </Suspense>
      <main className="min-h-0 min-w-0 flex-1 overflow-y-auto overflow-x-hidden bg-surface p-3 sm:p-4 lg:p-6">
        {children}
      </main>
    </div>
  );
}
