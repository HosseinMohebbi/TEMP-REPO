import { Suspense } from "react";
import { PlaceholderPage } from "@/Presentation/Panel/PlaceholderPage";

const PAGE_TITLES: Record<string, string> = {
  dashboard: "داشبورد",
  donations: "پیشنهادهای اهدایی",
  barcode: "بارکد و لیبل",
  createnewproduct: "تعریف کالای جدید",
  stockoutbound: "ثبت حواله خروج انبار",
  stockoutboundmanaging: "ثبت خروج از انبار",
  "pick-queue": "ثبت خروج از انبار",
  dispatch: "رهگیری سفارش‌ها",
  "shipment-api": "ثبت کد رهگیری مرسوله‌ها",
  cms: "محتوای سایت",
  integrations: "API و رویدادها",
  "admin-stock": "موجودی و قفسه‌بندی",
  analytics: "گزارش‌های مدیریتی",
  "group-entry": "پروفایل گروه",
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

async function PanelPlaceholderContent({
  params,
}: PanelPlaceholderPageProps) {
  const { page } = await params;
  return <PlaceholderPage title={PAGE_TITLES[page] ?? "صفحه یافت نشد"} />;
}

export default function PanelPlaceholderPage({
  params,
}: PanelPlaceholderPageProps) {
  return (
    <Suspense fallback={<PlaceholderPage title="در حال بارگذاری..." />}>
      <PanelPlaceholderContent params={params} />
    </Suspense>
  );
}
