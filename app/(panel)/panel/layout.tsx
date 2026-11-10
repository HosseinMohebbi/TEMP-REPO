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
      <main className="min-h-screen flex-1">{children}</main>
    </div>
  );
}
