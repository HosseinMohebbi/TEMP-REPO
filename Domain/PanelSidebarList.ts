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

export type PanelSidebarChild = {
  id: string;
  title: string;
  icon: PanelSidebarIconName;
  path: string;
};

export type PanelSidebarItem = {
  id: string;
  title: string;
  icon: PanelSidebarIconName;
  path?: string;
  children?: PanelSidebarChild[];
};

export type PanelSidebarRole =
  | "group"
  | "donor"
  | "sponsor"
  | "admin"
  | "warehouse";

export const PanelSidebarList: Record<PanelSidebarRole, PanelSidebarItem[]> = {
  group: [
    { id: "dashboard", title: "داشبورد گروه مردمی", icon: "grid", path: "/panel" },
    {
      id: "group-entry",
      title: "پروفایل گروه",
      icon: "people",
      path: "/panel/group-entry",
    },
    { id: "catalog", title: "فروشگاه کالاها", icon: "bag", path: "/panel/catalog" },
    { id: "cart", title: "سبد خرید", icon: "cart", path: "/panel/cart" },
    {
      id: "v3-orders",
      title: "پیگیری سفارش‌ها",
      icon: "file",
      path: "/panel/v3-orders",
    },
    {
      id: "distribution",
      title: "گزارش توزیع",
      icon: "people",
      path: "/panel/distribution",
    },
    { id: "support", title: "پشتیبانی", icon: "help", path: "/panel/support" },
  ],
  donor: [
    { id: "dashboard", title: "داشبورد خیر", icon: "grid", path: "/panel" },
    {
      id: "b5-donor-supplies",
      title: "سوابق تأمین و موجودی",
      icon: "box",
      path: "/panel/b5-donor-supplies",
    },
    {
      id: "b5-donor-distributions",
      title: "توزیع به گروه‌ها",
      icon: "truck",
      path: "/panel/b5-donor-distributions",
    },
    {
      id: "b5-donor-beneficiaries",
      title: "دریافت‌کنندگان نهایی",
      icon: "people",
      path: "/panel/b5-donor-beneficiaries",
    },
    {
      id: "catalog",
      title: "فروشگاه / حمایت از کالا",
      icon: "bag",
      path: "/panel/catalog",
    },
    { id: "donate", title: "ثبت اهدای کالا", icon: "gift", path: "/panel/donate" },
    {
      id: "impact",
      title: "گزارش اثرگذاری",
      icon: "chart",
      path: "/panel/impact",
    },
    {
      id: "profile",
      title: "اطلاعات حساب",
      icon: "people",
      path: "/panel/profile",
    },
    { id: "support", title: "پشتیبانی", icon: "help", path: "/panel/support" },
  ],
  sponsor: [
    { id: "dashboard", title: "داشبورد نهاد حامی", icon: "grid", path: "/panel" },
    {
      id: "inventory",
      title: "کالاهای تأمین‌شده",
      icon: "box",
      path: "/panel/inventory",
    },
    { id: "groups", title: "گروه‌های مورد حمایت", icon: "people", path: "/panel/groups" },
    {
      id: "sponsororders",
      title: "توزیع و سفارش‌ها",
      icon: "truck",
      path: "/panel/sponsororders",
    },
    {
      id: "impact",
      title: "گزارش اثرگذاری",
      icon: "chart",
      path: "/panel/impact",
    },
    {
      id: "integrations",
      title: "اتصال و API",
      icon: "settings",
      path: "/panel/integrations",
    },
  ],
  admin: [
    { id: "dashboard", title: "داشبورد مدیریت", icon: "grid", path: "/panel" },
    {
      id: "donations",
      title: "پیشنهادهای اهدایی",
      icon: "gift",
      path: "/panel/donations",
    },
    {
      id: "inbound",
      title: "ورود به انبار",
      icon: "download",
      children: [
        {
          id: "product-approvals",
          title: "تأیید و انتشار کالا",
          icon: "check",
          path: "/panel/product-approvals",
        },
        {
          id: "barcode",
          title: "بارکد و لیبل",
          icon: "scan",
          path: "/panel/barcode",
        },
        {
          id: "createnewproduct",
          title: "تعریف کالای جدید",
          icon: "plus",
          path: "/panel/createnewproduct",
        },
      ],
    },
    {
      id: "outbound",
      title: "خروج از انبار",
      icon: "truck",
      children: [
        {
          id: "adminorders",
          title: "لیست سفارش های ارسالی",
          icon: "file",
          path: "/panel/adminorders",
        },
        {
          id: "manager-queue",
          title: "ثبت حواله خروج انبار",
          icon: "check",
          path: "/panel/manager-queue",
        },
        {
          id: "shipment-api",
          title: "ثبت کد رهگیری مرسوله ها",
          icon: "truck",
          path: "/panel/shipment-api",
        },
      ],
    },
    {
      id: "settings",
      title: "تنظیمات",
      icon: "settings",
      children: [
        { id: "users", title: "مدیریت کاربران", icon: "people", path: "/panel/users" },
        { id: "groups", title: "مدیریت گروه‌ها", icon: "people", path: "/panel/groups" },
        {
          id: "inventory",
          title: "مدیریت انبار",
          icon: "box",
          path: "/panel/inventory",
        },
        {
          id: "providers",
          title: "تعریف تأمین‌کننده/خیر",
          icon: "shield",
          path: "/panel/providers",
        },
        {
          id: "payments",
          title: "ثبت تعرفه خدمات",
          icon: "wallet",
          path: "/panel/payments",
        },
        {
          id: "base-information",
          title: "تعریف اطلاعات پایه",
          icon: "settings",
          path: "/panel/base-information",
        },
        { id: "cms", title: "محتوای سایت", icon: "edit", path: "/panel/cms" },
        {
          id: "integrations",
          title: "API و رویدادها",
          icon: "settings",
          path: "/panel/integrations",
        },
      ],
    },
    { id: "products", title: "لیست کالاها", icon: "bag", path: "/panel/products" },
    {
      id: "admin-stock",
      title: "موجودی و قفسه‌بندی",
      icon: "box",
      path: "/panel/admin-stock",
    },
    {
      id: "analytics",
      title: "گزارش‌های مدیریتی",
      icon: "chart",
      path: "/panel/analytics",
    },
  ],
  warehouse: [
    { id: "dashboard", title: "داشبورد انباردار", icon: "grid", path: "/panel" },
    {
      id: "in",
      title: "ورود به انبار",
      icon: "download",
      children: [
        {
          id: "barcode",
          title: "بارکد و لیبل",
          icon: "scan",
          path: "/panel/barcode",
        },
        {
          id: "createnewproduct",
          title: "تعریف کالای جدید",
          icon: "plus",
          path: "/panel/createnewproduct",
        },
        {
          id: "lot-editor",
          title: "ثبت رسید انبار",
          icon: "download",
          path: "/panel/lot-editor",
        },
      ],
    },
    {
      id: "out",
      title: "خروج از انبار",
      icon: "truck",
      children: [
        {
          id: "adminorders",
          title: "لیست سفارش های ارسالی",
          icon: "file",
          path: "/panel/adminorders",
        },
        {
          id: "pick-queue",
          title: "ثبت خروج از انبار",
          icon: "file",
          path: "/panel/pick-queue",
        },
        {
          id: "dispatch",
          title: "رهگیری سفارش ها",
          icon: "truck",
          path: "/panel/dispatch",
        },
      ],
    },
    { id: "products", title: "لیست کالاها", icon: "bag", path: "/panel/products" },
    {
      id: "inventory",
      title: "موجودی و قفسه‌بندی",
      icon: "box",
      path: "/panel/inventory",
    },
  ],
};
