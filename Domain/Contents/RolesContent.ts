import type { FeatureIconName } from "./FeatureIconName";

type RolesContentItemType = {
    id: string;
    title: string;
    description: string;
    cta: string;
    variant: "primary" | "light";
    icon: FeatureIconName;
}

type RolesContentType = {
    badge: string;
    title: string;
    subtitle: string;
    items: RolesContentItemType[]
}

export const rolesContent: RolesContentType = {
    badge: "یک پلتفرم، دو مسیر اثرگذار",
    title: "نقش شما در رساندن نیکی چیست؟",
    subtitle:
      "تجربه هر کاربر در برسان ابتدا متناسب با نقش او طراحی شده، از درخواست کالا تا تأمین و مشاهده اثر واقعی کمک‌ها.",
    items: [
      {
        id: "group",
        title: "گروه مردمی یا خیریه هستم",
        description:
          "با ثبت‌نام و تأیید، اقلام موردنیاز را از فروشگاه انتخاب کنید؛ با اعتبار حمایتی سفارش دهید و توزیع را گزارش کنید.",
        cta: "ورود به مسیر دریافت کالا",
        variant: "primary" as const,
        icon: "users",
      },
      {
        id: "donor",
        title: "خیر یا تأمین‌کننده هستم",
        description:
          "به جمع همراهان برسان بپیوندید؛ کالای مازاد اهدا کنید، از فهرست نیازها حمایت کنید و ببینید کمک شما کجا اثر گذاشته است.",
        cta: "ورود به مسیر حمایت",
        variant: "light" as const,
        icon: "gift",
      },
      {
        id: "org",
        title: "نهاد یا مجموعه حامی هستم",
        description:
          "طرح حمایتی تعریف کنید، گروه‌های مورد اعتماد را معرفی کنید و موجودی، سفارش‌ها و نتیجه توزیع را در داشبورد ببینید.",
        cta: "مشاهده پنل حمایتی نهاد",
        variant: "light" as const,
        icon: "building",
      },
    ],
  };
  