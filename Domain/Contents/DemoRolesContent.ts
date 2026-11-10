export type DemoRoleIconName =
  | "users"
  | "heart"
  | "chart"
  | "settings"
  | "package";

export type DemoRoleItem = {
  id: string;
  title: string;
  description: string;
  icon: DemoRoleIconName;
};

export type DemoRolesContentType = {
  title: string;
  subtitle: string;
  info: string;
  resetLabel: string;
  items: DemoRoleItem[];
};

export const demoRolesContent: DemoRolesContentType = {
  title: "ورود به نقش‌های نمایشی",
  subtitle:
    "بدون ثبت‌نام واقعی، یکی از پنل‌ها را انتخاب کنید تا کل مسیرهای سامانه را بررسی کنید. داده‌های نمونه میان نقش‌ها مشترک‌اند.",
  info: "برای دیدن نحوه عضویت واقعی هر مسیر، از صفحه اصلی روی کارت همان نقش بزنید.",
  resetLabel: "بازنشانی همه داده‌های آزمایشی",
  items: [
    {
      id: "group",
      title: "گروه مردمی",
      description: "انتخاب کالا، اعتبار، سفارش و گزارش توزیع",
      icon: "users",
    },
    {
      id: "donor",
      title: "خیر و تأمین‌کننده",
      description: "فروشگاه، اهدای کالا و کمک مالی",
      icon: "heart",
    },
    {
      id: "org",
      title: "نهاد حامی / بنیاد",
      description: "پایش توزیع، برنامه اختصاصی و گروه‌ها",
      icon: "chart",
    },
    {
      id: "admin",
      title: "مدیر سامانه",
      description: "کاتالوگ‌ها، گروه‌ها، گزارش مالی و تنظیمات",
      icon: "settings",
    },
    {
      id: "warehouse",
      title: "انباردار",
      description: "دریافت کالا، اسکن، برداشت، بسته‌بندی و ارسال",
      icon: "package",
    },
  ],
};
