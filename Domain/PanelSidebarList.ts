import {
  UserRole,
  expandUserRoles,
  hasAdminUserRole,
  hasWarehouseUserRole,
} from "@/Application/Domain/Enums/UserRole";

export type PanelSidebarIconName =
  | "grid"
  | "people"
  | "bag"
  | "cart"
  | "file"
  | "help"
  | "box"
  | "truck"
  | "gift"
  | "chart"
  | "settings"
  | "check"
  | "scan"
  | "plus"
  | "download"
  | "shield"
  | "wallet"
  | "edit";

export type PanelSidebarRole =
  | "group"
  | "donor"
  | "sponsor"
  | "admin"
  | "warehouse";

export type PanelSidebarChild = {
  id: string;
  title: string;
  icon: PanelSidebarIconName;
  path: string;
  roles: UserRole[];
};

export type PanelSidebarItem = {
  id: string;
  title: string;
  icon: PanelSidebarIconName;
  path?: string;
  roles: UserRole[];
  children?: PanelSidebarChild[];
};

const ADMIN_ROLES = [UserRole.ADMIN, UserRole.SUPER_ADMIN] as const;
const WAREHOUSE_ROLES = [UserRole.STOCK_KEEPER] as const;
const STAFF_ROLES = [
  UserRole.ADMIN,
  UserRole.SUPER_ADMIN,
  UserRole.STOCK_KEEPER,
] as const;

/** Shared admin + warehouse menu; roles match backend UserRole enum names. */
const staffSidebarItems: PanelSidebarItem[] = [
  {
    id: "dashboard",
    title: "داشبورد مدیریت",
    icon: "grid",
    path: "/panel",
    roles: [...STAFF_ROLES],
  },
  // {
  //   id: "donations",
  //   title: "پیشنهادهای اهدایی",
  //   icon: "gift",
  //   path: "/panel/donations",
  //   roles: [...ADMIN_ROLES],
  // },
  {
    id: "inbound",
    title: "ورود به انبار",
    icon: "download",
    roles: [...STAFF_ROLES],
    children: [
      {
        id: "product-approvals",
        title: "تأیید و انتشار کالا",
        icon: "check",
        path: "/panel/product-approvals",
        roles: [...ADMIN_ROLES],
      },
      {
        id: "barcode",
        title: "بارکد و لیبل",
        icon: "scan",
        path: "/panel/barcode",
        roles: [...ADMIN_ROLES],
      },
      {
        id: "createnewproduct",
        title: "تعریف کالای جدید",
        icon: "plus",
        path: "/panel/createnewproduct",
        roles: [...STAFF_ROLES],
      },
      {
        id: "lot-editor",
        title: "ثبت رسید انبار",
        icon: "download",
        path: "/panel/lot-editor",
        roles: [...STAFF_ROLES],
      },
    ],
  },
  {
    id: "outbound",
    title: "خروج از انبار",
    icon: "truck",
    roles: [...STAFF_ROLES],
    children: [
      {
        id: "orders",
        title: "لیست سفارش های ارسالی",
        icon: "file",
        path: "/panel/orders",
        roles: [...STAFF_ROLES],
      },
      {
        id: "stockoutbound",
        title: "ثبت حواله خروج انبار",
        icon: "check",
        path: "/panel/stockoutbound",
        roles: [...ADMIN_ROLES],
      },
      {
        id: "shipment-api",
        title: "ثبت کد رهگیری مرسوله ها",
        icon: "truck",
        path: "/panel/shipment-api",
        roles: [...ADMIN_ROLES],
      },
      {
        id: "stockoutboundmanaging",
        title: "ثبت خروج از انبار",
        icon: "file",
        path: "/panel/stockoutboundmanaging",
        roles: [...ADMIN_ROLES],
      },
      {
        id: "dispatch",
        title: "رهگیری سفارش ها",
        icon: "truck",
        path: "/panel/dispatch",
        roles: [...STAFF_ROLES],
      },
    ],
  },
  {
    id: "settings",
    title: "تنظیمات",
    icon: "settings",
    roles: [...ADMIN_ROLES],
    children: [
      {
        id: "users",
        title: "مدیریت کاربران",
        icon: "people",
        path: "/panel/users",
        roles: [...ADMIN_ROLES],
      },
      {
        id: "groups",
        title: "مدیریت گروه‌ها",
        icon: "people",
        path: "/panel/groups",
        roles: [...ADMIN_ROLES],
      },
      {
        id: "inventory-settings",
        title: "مدیریت انبار",
        icon: "box",
        path: "/panel/inventory",
        roles: [...ADMIN_ROLES],
      },
      {
        id: "providers",
        title: "تعریف تأمین‌کننده/خیر",
        icon: "shield",
        path: "/panel/providers",
        roles: [...ADMIN_ROLES],
      },
      {
        id: "payments",
        title: "ثبت تعرفه خدمات",
        icon: "wallet",
        path: "/panel/payments",
        roles: [...ADMIN_ROLES],
      },
      {
        id: "base-information",
        title: "تعریف اطلاعات پایه",
        icon: "settings",
        path: "/panel/base-information",
        roles: [...ADMIN_ROLES],
      },
      {
        id: "cms",
        title: "محتوای سایت",
        icon: "edit",
        path: "/panel/cms",
        roles: [...ADMIN_ROLES],
      },
      // {
      //   id: "integrations",
      //   title: "API و رویدادها",
      //   icon: "settings",
      //   path: "/panel/integrations",
      //   roles: [...ADMIN_ROLES],
      // },
    ],
  },
  {
    id: "products",
    title: "لیست کالاها",
    icon: "bag",
    path: "/panel/products",
    roles: [...STAFF_ROLES],
  },
  {
    id: "catalog",
    title: "فروشگاه کالاها",
    icon: "bag",
    path: "/panel/shop",
    roles: [...ADMIN_ROLES],
  },
  {
    id: "cart",
    title: "سبد خرید",
    icon: "cart",
    path: "/panel/cart",
    roles: [...ADMIN_ROLES],
  },
  {
    id: "admin-stock",
    title: "موجودی و قفسه‌بندی",
    icon: "box",
    path: "/panel/admin-stock",
    roles: [...ADMIN_ROLES],
  },
  {
    id: "warehouse-inventory",
    title: "موجودی و قفسه‌بندی",
    icon: "box",
    path: "/panel/inventory",
    roles: [...WAREHOUSE_ROLES],
  },
  // {
  //   id: "analytics",
  //   title: "گزارش‌های مدیریتی",
  //   icon: "chart",
  //   path: "/panel/analytics",
  //   roles: [...ADMIN_ROLES],
  // },
];

const groupSidebarItems: PanelSidebarItem[] = [
  {
    id: "dashboard",
    title: "داشبورد گروه مردمی",
    icon: "grid",
    path: "/panel",
    roles: [UserRole.GroupPeople],
  },
  {
    id: "group-entry",
    title: "پروفایل گروه",
    icon: "people",
    path: "/panel/group-entry",
    roles: [UserRole.GroupPeople],
  },
  {
    id: "catalog",
    title: "فروشگاه کالاها",
    icon: "bag",
    path: "/panel/shop",
    roles: [UserRole.GroupPeople],
  },
  {
    id: "cart",
    title: "سبد خرید",
    icon: "cart",
    path: "/panel/cart",
    roles: [UserRole.GroupPeople],
  },
  {
    id: "v3-orders",
    title: "پیگیری سفارش‌ها",
    icon: "file",
    path: "/panel/v3-orders",
    roles: [UserRole.GroupPeople],
  },
  {
    id: "distribution",
    title: "گزارش توزیع",
    icon: "people",
    path: "/panel/distribution",
    roles: [UserRole.GroupPeople],
  },
  {
    id: "support",
    title: "پشتیبانی",
    icon: "help",
    path: "/panel/support",
    roles: [UserRole.GroupPeople],
  },
];

const donorSidebarItems: PanelSidebarItem[] = [
  {
    id: "dashboard",
    title: "داشبورد خیر",
    icon: "grid",
    path: "/panel",
    roles: [UserRole.SUPPLIER],
  },
  {
    id: "b5-donor-supplies",
    title: "سوابق تأمین و موجودی",
    icon: "box",
    path: "/panel/b5-donor-supplies",
    roles: [UserRole.SUPPLIER],
  },
  {
    id: "b5-donor-distributions",
    title: "توزیع به گروه‌ها",
    icon: "truck",
    path: "/panel/b5-donor-distributions",
    roles: [UserRole.SUPPLIER],
  },
  {
    id: "b5-donor-beneficiaries",
    title: "دریافت‌کنندگان نهایی",
    icon: "people",
    path: "/panel/b5-donor-beneficiaries",
    roles: [UserRole.SUPPLIER],
  },
  {
    id: "catalog",
    title: "فروشگاه / حمایت از کالا",
    icon: "bag",
    path: "/panel/shop",
    roles: [UserRole.SUPPLIER],
  },
  {
    id: "cart",
    title: "سبد خرید",
    icon: "cart",
    path: "/panel/cart",
    roles: [UserRole.SUPPLIER],
  },
  {
    id: "donate",
    title: "ثبت اهدای کالا",
    icon: "gift",
    path: "/panel/donate",
    roles: [UserRole.SUPPLIER],
  },
  {
    id: "impact",
    title: "گزارش اثرگذاری",
    icon: "chart",
    path: "/panel/impact",
    roles: [UserRole.SUPPLIER],
  },
  {
    id: "profile",
    title: "اطلاعات حساب",
    icon: "people",
    path: "/panel/profile",
    roles: [UserRole.SUPPLIER],
  },
  {
    id: "support",
    title: "پشتیبانی",
    icon: "help",
    path: "/panel/support",
    roles: [UserRole.SUPPLIER],
  },
];

const sponsorSidebarItems: PanelSidebarItem[] = [
  {
    id: "dashboard",
    title: "داشبورد نهاد حامی",
    icon: "grid",
    path: "/panel",
    roles: [UserRole.FUNDER],
  },
  {
    id: "inventory",
    title: "کالاهای تأمین‌شده",
    icon: "box",
    path: "/panel/inventory",
    roles: [UserRole.FUNDER],
  },
  {
    id: "groups",
    title: "گروه‌های مورد حمایت",
    icon: "people",
    path: "/panel/groups",
    roles: [UserRole.FUNDER],
  },
  {
    id: "sponsororders",
    title: "توزیع و سفارش‌ها",
    icon: "truck",
    path: "/panel/sponsororders",
    roles: [UserRole.FUNDER],
  },
  {
    id: "impact",
    title: "گزارش اثرگذاری",
    icon: "chart",
    path: "/panel/impact",
    roles: [UserRole.FUNDER],
  },
  {
    id: "integrations",
    title: "اتصال و API",
    icon: "settings",
    path: "/panel/integrations",
    roles: [UserRole.FUNDER],
  },
];

function canAccessByUserRoles(
  itemRoles: UserRole[],
  userRoles: readonly string[],
): boolean {
  if (hasAdminUserRole(userRoles)) {
    return true;
  }

  const normalizedUserRoles = expandUserRoles(userRoles);
  return itemRoles.some((role) => normalizedUserRoles.includes(role));
}

function filterSidebarItems(
  items: PanelSidebarItem[],
  userRoles: readonly string[],
): PanelSidebarItem[] {
  const isWarehouseOnly =
    !hasAdminUserRole(userRoles) && hasWarehouseUserRole(userRoles);

  return items
    .map((item) => {
      if (!canAccessByUserRoles(item.roles, userRoles)) {
        return null;
      }

      if (!item.children?.length) {
        return {
          ...item,
          title:
            isWarehouseOnly && item.id === "dashboard"
              ? "داشبورد انباردار"
              : item.title,
        };
      }

      const children = item.children.filter((child) =>
        canAccessByUserRoles(child.roles, userRoles),
      );

      // Parent groups like inbound/outbound have no path — drop only if no child left.
      if (children.length === 0 && !item.path) {
        return null;
      }

      return {
        ...item,
        title:
          isWarehouseOnly && item.id === "dashboard"
            ? "داشبورد انباردار"
            : item.title,
        children: children.length > 0 ? children : undefined,
      };
    })
    .filter((item): item is PanelSidebarItem => item != null);
}

export function getSidebarItemsForUserRoles(
  userRoles: readonly string[],
): PanelSidebarItem[] {
  const normalized = expandUserRoles(userRoles);

  if (hasAdminUserRole(normalized)) {
    return filterSidebarItems(staffSidebarItems, normalized).filter(
      (item) => item.id !== "warehouse-inventory",
    );
  }

  if (hasWarehouseUserRole(normalized)) {
    return filterSidebarItems(staffSidebarItems, normalized);
  }

  if (normalized.includes(UserRole.GroupPeople)) {
    return groupSidebarItems;
  }

  if (normalized.includes(UserRole.SUPPLIER)) {
    return donorSidebarItems;
  }

  if (normalized.includes(UserRole.FUNDER)) {
    return sponsorSidebarItems;
  }

  // کاربر بدون نقش (یا فقط USER) فقط پشتیبانی ببیند
  if (
    normalized.length === 0 ||
    normalized.every((role) => role === UserRole.USER)
  ) {
    return [
      {
        id: "support",
        title: "پشتیبانی",
        icon: "help",
        path: "/panel/support",
        roles: [],
      },
    ];
  }

  return [];
}

/** @deprecated Prefer getSidebarItemsForUserRoles with JWT roles. */
export function getSidebarItemsForRole(
  role: PanelSidebarRole,
): PanelSidebarItem[] {
  switch (role) {
    case "group":
      return getSidebarItemsForUserRoles([UserRole.GroupPeople]);
    case "donor":
      return getSidebarItemsForUserRoles([UserRole.SUPPLIER]);
    case "sponsor":
      return getSidebarItemsForUserRoles([UserRole.FUNDER]);
    case "admin":
      return getSidebarItemsForUserRoles([UserRole.ADMIN]);
    case "warehouse":
      return getSidebarItemsForUserRoles([UserRole.STOCK_KEEPER]);
    default:
      return [];
  }
}

/** @deprecated Prefer getSidebarItemsForUserRoles. */
export const PanelSidebarList: Record<PanelSidebarRole, PanelSidebarItem[]> = {
  group: getSidebarItemsForRole("group"),
  donor: getSidebarItemsForRole("donor"),
  sponsor: getSidebarItemsForRole("sponsor"),
  admin: getSidebarItemsForRole("admin"),
  warehouse: getSidebarItemsForRole("warehouse"),
};
