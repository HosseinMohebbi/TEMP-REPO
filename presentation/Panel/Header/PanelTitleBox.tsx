"use client";

import { ShoppingBag } from "lucide-react";
import { usePathname } from "next/navigation";
import TitleBox from "@/Presentation/Panel/Header/TitleBox";

const PAGE_TITLES: Record<
  string,
  {
    title: string;
    description: string;
    showBagIcon?: boolean;
  }
> = {
  "/panel/catalog": {
    title: "فروشگاه اقلام مجاز گروه",
    description:
      "این اقلام برای گروه شما مجاز و قابل سفارش هستند. قیمت و تخفیف هر قلم مشخص است.",
    showBagIcon: true,
  },
};

const DEFAULT_TITLE = {
  title: "پنل کاربری",
  description: "مدیریت فعالیت‌های گروه",
  showBagIcon: false,
};

export default function PanelTitleBox() {
  const pathname = usePathname();
  const content = PAGE_TITLES[pathname] ?? DEFAULT_TITLE;

  return (
    <TitleBox
      title={content.title}
      description={content.description}
      icon={
        content.showBagIcon ? (
          <ShoppingBag className="size-8 text-white" aria-hidden strokeWidth={1.8} />
        ) : undefined
      }
    />
  );
}
