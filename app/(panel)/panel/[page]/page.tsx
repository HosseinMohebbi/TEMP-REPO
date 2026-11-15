import { PlaceholderPage } from "@/presentation/Panel/PlaceholderPage";

const PAGE_TITLES: Record<string, string> = {
  dashboard: "داشبورد",
  donations: "پیشنهادهای اهدایی",
  "product-approvals": "تأیید و انتشار کالا",
  barcode: "بارکد و لیبل",
  createnewproduct: "تعریف کالای جدید",
  "lot-editor": "ثبت رسید انبار",
  adminorders: "لیست سفارش‌های ارسالی",
  "manager-queue": "ثبت حواله خروج انبار",
  "pick-queue": "ثبت خروج از انبار",
  dispatch: "رهگیری سفارش‌ها",
  "shipment-api": "ثبت کد رهگیری مرسوله‌ها",
  payments: "ثبت تعرفه خدمات",
  cms: "محتوای سایت",
  integrations: "API و رویدادها",
  products: "لیست کالاها",
  "admin-stock": "موجودی و قفسه‌بندی",
  analytics: "گزارش‌های مدیریتی",
  "group-entry": "پروفایل گروه",
  catalog: "فروشگاه کالاها",
  cart: "سبد خرید",
  "v3-orders": "پیگیری سفارش‌ها",
  distribution: "گزارش توزیع",
  support: "پشتیبانی",
  "b5-donor-supplies": "سوابق تأمین و موجودی",
  "b5-donor-distributions": "توزیع به گروه‌ها",
  "b5-donor-beneficiaries": "دریافت‌کنندگان نهایی",
  donate: "ثبت اهدای کالا",
  impact: "گزارش اثرگذاری",
  profile: "اطلاعات حساب",
  sponsororders: "توزیع و سفارش‌ها",
};

type PanelPlaceholderPageProps = {
  params: Promise<{
    page: string;
  }>;
};

export default async function PanelPlaceholderPage({
  params,
}: PanelPlaceholderPageProps) {
  const { page } = await params;
  return <PlaceholderPage title={PAGE_TITLES[page] ?? "صفحه یافت نشد"} />;
}
