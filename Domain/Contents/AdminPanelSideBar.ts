import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  Boxes,
  Gift,
  LayoutDashboard,
  List,
  PackageMinus,
  PackagePlus,
  Settings,
} from "lucide-react";

export type AdminNavChild = {
  label: string;
  href: string;
};

export type AdminNavItem = {
  label: string;
  href?: string;
  icon: LucideIcon;
  children?: AdminNavChild[];
};

export const adminNavItems: AdminNavItem[] = [
  {
    label: "داشبورد مدیریت",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    label: "پیشنهادهای اهدایی",
    href: "/admin/donation-suggestions",
    icon: Gift,
  },
  {
    label: "ورود به انبار",
    icon: PackagePlus,
    children: [
      { label: "تایید و انتشار کالا", href: "/admin/inbound/approve" },
      { label: "بارکد و لیبل", href: "/admin/inbound/barcode" },
      { label: "تعریف کالای جدید", href: "/admin/inbound/new-item" },
    ],
  },
  {
    label: "خروج از انبار",
    icon: PackageMinus,
    children: [
      { label: "لیست سفارش‌های ارسالی", href: "/admin/outbound/orders" },
      { label: "ثبت حواله خروج از انبار", href: "/admin/outbound/voucher" },
      { label: "ثبت کد رهگیری مرسوله‌ها", href: "/admin/outbound/tracking" },
    ],
  },
  {
    label: "تنظیمات",
    icon: Settings,
    children: [
      { label: "مدیریت کاربران", href: "/admin/settings/users" },
      { label: "مدیریت گروه‌ها", href: "/admin/settings/groups" },
      { label: "مدیریت انبار", href: "/admin/settings/warehouse" },
      { label: "تعریف تامین‌کننده / خیر", href: "/admin/settings/providers" },
      { label: "ثبت تعرفه خدمات", href: "/admin/settings/tariffs" },
      { label: "تعریف اطلاعات پایه", href: "/admin/settings/base-info" },
      { label: "محتوای سایت", href: "/admin/settings/site-content" },
      { label: "API و رویدادها", href: "/admin/settings/api-events" },
    ],
  },
  {
    label: "لیست کالاها",
    href: "/admin/items",
    icon: List,
  },
  {
    label: "موجودی و قفسه‌بندی",
    href: "/admin/inventory",
    icon: Boxes,
  },
  {
    label: "گزارش‌های مدیریتی",
    href: "/admin/reports",
    icon: BarChart3,
  },
];

export function getAdminPageTitle(pathname: string): string {
  if (pathname.includes("/admin/settings/warehouse/") && pathname.endsWith("/storage-positions")) {
    return "موقعیت‌های انبارش";
  }

  if (pathname.includes("/admin/settings/warehouse/") && pathname.includes("/managers")) {
    return "سوابق مدیران انبار";
  }

  for (const item of adminNavItems) {
    if (item.href === pathname) {
      return item.label;
    }

    const child = item.children?.find(
      (entry) =>
        entry.href === pathname || pathname.startsWith(`${entry.href}/`),
    );
    if (child) {
      return child.label;
    }
  }

  return "داشبورد مدیریت";
}
