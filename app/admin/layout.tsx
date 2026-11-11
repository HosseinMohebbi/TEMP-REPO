import type { Metadata } from "next";
import { AdminLayoutShell } from "@/Presentation/admin/AdminLayoutShell";

export const metadata: Metadata = {
  title: "پنل مدیریت | برسان",
};

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <AdminLayoutShell>{children}</AdminLayoutShell>;
}
