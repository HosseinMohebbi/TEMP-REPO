import type { FeatureIconName } from "./FeatureIconName";

type FeaturesContentItemType = {
    id: string;
    title: string;
    description: string;
    icon: FeatureIconName;
}

type FeaturesContentType = {
    badge: string;
    title: string;
    items: FeaturesContentItemType[]
}

export const featuresContent: FeaturesContentType = {
    badge: "ویژگی‌های کلیدی برسان",
    title: "چرا این مسیر برای رساندن نیکی متفاوت است؟",
    items: [
      {
        id: "multi",
        title: "چندحامی و مستقل",
        description: "هر خیریه، حلقه‌ای از زنجیره",
        icon: "heart",
      },
      {
        id: "catalog",
        title: "کاتالوگ متنوع",
        description: "پوشاک، و فراتر از آن",
        icon: "grid",
      },
      {
        id: "verified",
        title: "گروه‌های تأییدشده",
        description: "تضمین شفافیت کالا",
        icon: "shield",
      },
      {
        id: "track",
        title: "شفافیت و رهگیری",
        description: "از انبار تا خانواده‌ها",
        icon: "chart",
      },
    ],
  };