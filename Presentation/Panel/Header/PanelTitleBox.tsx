"use client";

import { usePathname } from "next/navigation";
import TitleBox from "@/Presentation/Panel/Header/TitleBox";
import { BagIcon } from "@/Presentation/Svgs/BagIcon";

const PAGE_TITLES: Record<
  string,
  {
    title: string;
    description: string;
    showBagIcon?: boolean;
  }
> = {
  "/panel/shop": {
    title: "فروشگاه کالاها",
    description:
      "این اقلام برای گروه شما مجاز و قابل سفارش هستند. قیمت و تخفیف هر قلم مشخص است.",
    showBagIcon: true,
  },
  "/panel/cart": {
    title: "سبد خرید",
    description: "",
    showBagIcon: false,
  },
  "/panel/cart/review": {
    title: "نهایی کردن سفارش",
    description: "نشانی تحویل، تعهدات و جزئیات پرداخت را بررسی و سفارش را ثبت کنید.",
    showBagIcon: false,
  },
  "/panel/lot-editor": {
    title: "رسید انبار",
    description:
      "برای هر رسید می‌توانید چند کالا ثبت کنید؛ اطلاعات سند مشترک است و مشخصات انبارش هر کالا جداگانه ثبت می‌شود.",
  },
  "/panel/users": {
    title: "مدیریت کاربران",
    description: "ایجاد، ویرایش و مدیریت وضعیت کاربران سیستم",
  },
  "/panel/inventory": {
    title: "مدیریت انبار",
    description: "تعریف انبار، موقعیت‌های انبارش و مدیریت انبارداران",
  },
  "/panel/providers": {
    title: "تعریف تأمین‌کننده / خیر",
    description: "ایجاد، فعال‌سازی و مدیریت تأمین‌کنندگان و خیرین سامانه",
  },
  "/panel/groups": {
    title: "مدیریت گروه‌ها",
    description: "ایجاد، ویرایش و مدیریت وضعیت گروه‌های مردمی سامانه",
  },
  "/panel/group-entry": {
    title: "پروفایل گروه",
    description: "مشخصات گروه و اطلاعات مسئول گروه",
  },
  "/panel/payments": {
    title: "ثبت تعرفه خدمات",
    description: "تعریف و مدیریت هزینه پردازش خدمات به ازای هر قلم",
  },
  "/panel/base-information": {
    title: "تعریف اطلاعات پایه",
    description:
      "مدیریت دسته‌ها، زیردسته‌ها، رنگ‌ها، برندها و سایر ویژگی‌های پایه کالا",
  },
  "/panel/products": {
    title: "لیست کالاها",
    description: "جستجو، فیلتر و مدیریت کالاهای ثبت‌شده در سامانه",
  },

  "/panel/createnewproduct": {
    title: "تعریف کالای جدید",
    description:
      "اطلاعات کالا، تصاویر و نام نهایی را مرحله‌به‌مرحله ثبت کنید.",
  },
  "/panel/product-approvals": {
    title: "تأیید و انتشار کالا",
    description:
      "ارزش مرجع هر کالا باید پیش از تأیید و انتشار توسط مدیر سیستم ثبت شود.",
  },

  "/panel/stockoutbound": {
    title: "ثبت حواله خروج انبار",
    description: "مشاهده سفارش‌های فعال و ثبت خروج کالا از انبار",
  },
  "/panel/stockoutboundmanaging": {
    title: "ثبت خروج از انبار",
    description: "مدیریت و پیگیری حواله‌های خروج انبار",
  },
  "/panel/admin-stock": {
    title: "موجودی بر مبنای خیر و محل استقرار",
    description:
      "موجودی به صورت تجمیعی نمایش داده می‌شود؛ ثبت ورود و خروج بر اساس تأمین‌کننده و موقعیت قفسه انجام می‌گیرد.",
  },
};

const DEFAULT_TITLE = {
  title: "پنل کاربری",
  description: "مدیریت فعالیت‌های گروه",
  showBagIcon: false,
};

function resolveTitle(pathname: string) {
  if (pathname.startsWith("/panel/shop/product/")) {
    return {
      title: "مشاهده محصول و انتخاب منبع",
      description:
        "جزئیات کالا را ببینید، منبع تأمین را انتخاب کنید و درخواست را ثبت کنید.",
      showBagIcon: true,
    };
  }

  if (pathname.startsWith("/panel/lot-editor/receipt/")) {
    return {
      title: "رسید انبار",
      description: "خلاصه رسید ثبت‌شده و اقلام دریافتی",
    };
  }

  if (pathname.startsWith("/panel/stockoutbound/scan/")) {
    return {
      title: "اسکن بارکد خروج انبار",
      description:
        "بارکد کالا را اسکن کنید و اقلام خروجی سفارش را ثبت نمایید.",
    };
  }

  if (
    pathname.startsWith("/panel/stockoutbound/order/") ||
    pathname.startsWith("/panel/stockoutbound/detail/")
  ) {
    return {
      title: "جزئیات سفارش",
      description:
        "مشاهده اقلام، منابع تأمین، اطلاعات درخواست‌کننده و جزئیات پرداخت",
    };
  }

  if (
    pathname.startsWith("/panel/stockoutboundmanaging/order/") ||
    pathname.startsWith("/panel/stockoutboundmanaging/detail/")
  ) {
    return {
      title: "جزئیات حواله خروج",
      description: "مشاهده اقلام خروجی و جزئیات حواله ثبت‌شده",
    };
  }

  return PAGE_TITLES[pathname] ?? DEFAULT_TITLE;
}

export default function PanelTitleBox() {
  const pathname = usePathname();
  const content = resolveTitle(pathname);

  return (
    <TitleBox
      title={content.title}
      description={content.description}
      icon={
        content.showBagIcon ? (
          <BagIcon className="size-8 text-white" />
        ) : undefined
      }
    />
  );
}
