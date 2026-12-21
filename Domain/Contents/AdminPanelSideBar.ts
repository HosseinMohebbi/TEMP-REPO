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
import {
  UserRole,
  expandUserRoles,
  hasAdminUserRole,
} from "@/Application/Domain/Enums/UserRole";

export type AdminNavChild = {
  label: string;
  href: string;
  roles: UserRole[];
};

export type AdminNavItem = {
  label: string;
  href?: string;
  icon: LucideIcon;
  roles: UserRole[];
  children?: AdminNavChild[];
};

const ADMIN_ROLES = [UserRole.ADMIN, UserRole.SUPER_ADMIN] as const;
const STAFF_ROLES = [
  UserRole.ADMIN,
  UserRole.SUPER_ADMIN,
  UserRole.STOCK_KEEPER,
] as const;

export const adminNavItems: AdminNavItem[] = [
  {
    label: "داشبورد مدیریت",
    href: "/admin",
    icon: LayoutDashboard,
    roles: [...STAFF_ROLES],
  },
  // {
  //   label: "پیشنهادهای اهدایی",
  //   href: "/admin/donation-suggestions",
  //   icon: Gift,
  //   roles: [...ADMIN_ROLES],
  // },
  {
    label: "ورود به انبار",
    icon: PackagePlus,
    roles: [...STAFF_ROLES],
    children: [
      {
        label: "تایید و انتشار کالا",
        href: "/admin/inbound/approve",
        roles: [...ADMIN_ROLES],
      },
      {
        label: "بارکد و لیبل",
        href: "/admin/inbound/barcode",
        roles: [...ADMIN_ROLES],
      },
      {
        label: "تعریف کالای جدید",
        href: "/admin/inbound/new-item",
        roles: [...STAFF_ROLES],
      },
      {
        label: "ثبت رسید انبار",
        href: "/panel/lot-editor",
        roles: [...STAFF_ROLES],
      },
    ],
  },
  {
    label: "خروج از انبار",
    icon: PackageMinus,
    roles: [...STAFF_ROLES],
    children: [
      {
        label: "لیست سفارش‌های ارسالی",
        href: "/admin/outbound/orders",
        roles: [...STAFF_ROLES],
      },
      {
        label: "ثبت حواله خروج از انبار",
        href: "/admin/outbound/voucher",
        roles: [...ADMIN_ROLES],
      },
      {
        label: "ثبت کد رهگیری مرسوله‌ها",
        href: "/admin/outbound/tracking",
        roles: [...ADMIN_ROLES],
      },
      {
        label: "ثبت خروج از انبار",
        href: "/panel/stockoutboundmanaging",
        roles: [...ADMIN_ROLES],
      },
      {
        label: "رهگیری سفارش‌ها",
        href: "/admin/outbound/order-tracking",
        roles: [...STAFF_ROLES],
      },
    ],
  },
  {
    label: "تنظیمات",
    icon: Settings,
    roles: [...ADMIN_ROLES],
    children: [
      {
        label: "مدیریت کاربران",
        href: "/admin/settings/users",
        roles: [...ADMIN_ROLES],
      },
      {
        label: "مدیریت گروه‌ها",
        href: "/admin/settings/groups",
        roles: [...ADMIN_ROLES],
      },
      {
        label: "مدیریت انبار",
        href: "/admin/settings/warehouse",
        roles: [...ADMIN_ROLES],
      },
      {
        label: "تعریف تامین‌کننده / خیر",
        href: "/admin/settings/providers",
        roles: [...ADMIN_ROLES],
      },
      {
        label: "ثبت تعرفه خدمات",
        href: "/admin/settings/tariffs",
        roles: [...ADMIN_ROLES],
      },
      {
        label: "تعریف اطلاعات پایه",
        href: "/admin/settings/base-info",
        roles: [...ADMIN_ROLES],
      },
      {
        label: "محتوای سایت",
        href: "/admin/settings/site-content",
        roles: [...ADMIN_ROLES],
      },
      // {
      //   label: "API و رویدادها",
      //   href: "/admin/settings/api-events",
      //   roles: [...ADMIN_ROLES],
      // },
    ],
  },
  {
    label: "لیست کالاها",
    href: "/admin/items",
    icon: List,
    roles: [...STAFF_ROLES],
  },
  {
    label: "موجودی و قفسه‌بندی",
    href: "/admin/inventory",
    icon: Boxes,
    roles: [...STAFF_ROLES],
  },
  // {
  //   label: "گزارش‌های مدیریتی",
  //   href: "/admin/reports",
  //   icon: BarChart3,
  //   roles: [...ADMIN_ROLES],
  // },
];

function canAccessNavRoles(
  itemRoles: UserRole[],
  userRoles: readonly string[],
): boolean {
  if (hasAdminUserRole(userRoles)) {
    return true;
  }

  const normalizedUserRoles = expandUserRoles(userRoles);
  return itemRoles.some((role) => normalizedUserRoles.includes(role));
}

export function getAdminNavItemsForUserRoles(
  userRoles: readonly string[],
): AdminNavItem[] {
  const normalized = expandUserRoles(userRoles);

  return adminNavItems
    .map((item) => {
      if (!canAccessNavRoles(item.roles, normalized)) {
        return null;
      }

      if (!item.children?.length) {
        return item;
      }

      const children = item.children.filter((child) =>
        canAccessNavRoles(child.roles, normalized),
      );

      if (children.length === 0 && !item.href) {
        return null;
      }

      return {
        ...item,
        children: children.length > 0 ? children : undefined,
      };
    })
    .filter((item): item is AdminNavItem => item != null);
}

/** @deprecated Prefer getAdminNavItemsForUserRoles with JWT roles. */
export function getAdminNavItemsForRole(
  role: "admin" | "warehouse",
): AdminNavItem[] {
  if (role === "admin") {
    return getAdminNavItemsForUserRoles([UserRole.ADMIN]);
  }

  return getAdminNavItemsForUserRoles([UserRole.STOCK_KEEPER]);
}

export function getAdminPageTitle(pathname: string): string {
  if (
    pathname.includes("/admin/settings/warehouse/") &&
    pathname.endsWith("/storage-positions")
  ) {
    return "موقعیت‌های انبارش";
  }

  if (
    pathname.includes("/admin/settings/warehouse/") &&
    pathname.includes("/managers")
  ) {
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
