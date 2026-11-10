type FooterContentColumnType = {
    title: string;
    links : string[]
}

type FooterContentType = {
    tagline: string;
    disclaimer: string;
    columns: FooterContentColumnType[];
    copyright: string
}

export const footerContent: FooterContentType = {
  tagline: "نیکی را به مقصد برسان",
  disclaimer:
    "سامانه «برسان» در این نسخه با داده‌های آزمایشی معرفی می‌شود. همه آمارها، سفارش‌ها و اشخاص این نسخه فرضی هستند.",
  columns: [
    {
      title: "راهنمای همراهی",
      links: ["عضویت گروه مردمی", "اهدای کالا", "پنل نهاد حامی"],
    },
    {
      title: "نسخه آزمایشی",
      links: ["مشاهده همه نقش‌ها", "راهنمای کاربری", "بازنشانی اطلاعات مسیر"],
    },
  ],
  copyright: "۱۴۰۴ — زیرساخت مفهومی پلتفرم برسان | نسخه آزمایشی",
};
