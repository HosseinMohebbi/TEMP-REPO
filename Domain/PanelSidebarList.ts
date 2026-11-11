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
};

export type PanelSidebarItem = {
  id: string;
  title: string;
  icon: PanelSidebarIconName;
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
    { id: "dashboard", title: "داشبورد گروه مردمی", icon: "grid" },
    { id: "group-entry", title: "پروفایل گروه", icon: "people" },
    { id: "catalog", title: "فروشگاه کالاها", icon: "bag" },
    { id: "cart", title: "سبد خرید", icon: "cart" },
    { id: "v3-orders", title: "پیگیری سفارش‌ها", icon: "file" },
    { id: "distribution", title: "گزارش توزیع", icon: "people" },
    { id: "support", title: "پشتیبانی", icon: "help" },
  ],
  donor: [
    { id: "dashboard", title: "داشبورد خیر", icon: "grid" },
    { id: "b5-donor-supplies", title: "سوابق تأمین و موجودی", icon: "box" },
    { id: "b5-donor-distributions", title: "توزیع به گروه‌ها", icon: "truck" },
    { id: "b5-donor-beneficiaries", title: "دریافت‌کنندگان نهایی", icon: "people" },
    { id: "catalog", title: "فروشگاه / حمایت از کالا", icon: "bag" },
    { id: "donate", title: "ثبت اهدای کالا", icon: "gift" },
    { id: "impact", title: "گزارش اثرگذاری", icon: "chart" },
    { id: "profile", title: "اطلاعات حساب", icon: "people" },
    { id: "support", title: "پشتیبانی", icon: "help" },
  ],
  sponsor: [
    { id: "dashboard", title: "داشبورد نهاد حامی", icon: "grid" },
    { id: "inventory", title: "کالاهای تأمین‌شده", icon: "box" },
    { id: "groups", title: "گروه‌های مورد حمایت", icon: "people" },
    { id: "sponsororders", title: "توزیع و سفارش‌ها", icon: "truck" },
    { id: "impact", title: "گزارش اثرگذاری", icon: "chart" },
    { id: "integrations", title: "اتصال و API", icon: "settings" },
  ],
  admin: [
    { id: "dashboard", title: "داشبورد مدیریت", icon: "grid" },
    { id: "donations", title: "پیشنهادهای اهدایی", icon: "gift" },
    {
      id: "inbound",
      title: "ورود به انبار",
      icon: "download",
      children: [
        { id: "product-approvals", title: "تأیید و انتشار کالا", icon: "check" },
        { id: "barcode", title: "بارکد و لیبل", icon: "scan" },
        { id: "product-editor", title: "تعریف کالای جدید", icon: "plus" },
      ],
    },
    {
      id: "outbound",
      title: "خروج از انبار",
      icon: "truck",
      children: [
        { id: "adminorders", title: "لیست سفارش های ارسالی", icon: "file" },
        { id: "manager-queue", title: "ثبت حواله خروج انبار", icon: "check" },
        { id: "shipment-api", title: "ثبت کد رهگیری مرسوله ها", icon: "truck" },
      ],
    },
    {
      id: "settings",
      title: "تنظیمات",
      icon: "settings",
      children: [
        { id: "user-management", title: "مدیریت کاربران", icon: "people" },
        { id: "groups", title: "مدیریت گروه‌ها", icon: "people" },
        { id: "inventory", title: "مدیریت انبار", icon: "box" },
        { id: "supplier-policies", title: "تعریف تأمین‌کننده/خیر", icon: "shield" },
        { id: "payments", title: "ثبت تعرفه خدمات", icon: "wallet" },
        { id: "base-information", title: "تعریف اطلاعات پایه", icon: "settings" },
        { id: "cms", title: "محتوای سایت", icon: "edit" },
        { id: "integrations", title: "API و رویدادها", icon: "settings" },
      ],
    },
    { id: "products", title: "لیست کالاها", icon: "bag" },
    { id: "admin-stock", title: "موجودی و قفسه‌بندی", icon: "box" },
    { id: "analytics", title: "گزارش‌های مدیریتی", icon: "chart" },
  ],
  warehouse: [
    { id: "dashboard", title: "داشبورد انباردار", icon: "grid" },
    {
      id: "in",
      title: "ورود به انبار",
      icon: "download",
      children: [
        { id: "barcode", title: "بارکد و لیبل", icon: "scan" },
        { id: "product-editor", title: "تعریف کالای جدید", icon: "plus" },
        { id: "lot-editor", title: "ثبت رسید انبار", icon: "download" },
      ],
    },
    {
      id: "out",
      title: "خروج از انبار",
      icon: "truck",
      children: [
        { id: "adminorders", title: "لیست سفارش های ارسالی", icon: "file" },
        { id: "pick-queue", title: "ثبت خروج از انبار", icon: "file" },
        { id: "dispatch", title: "رهگیری سفارش ها", icon: "truck" },
      ],
    },
    { id: "products", title: "لیست کالاها", icon: "bag" },
    { id: "inventory", title: "موجودی و قفسه‌بندی", icon: "box" },
  ],
};
