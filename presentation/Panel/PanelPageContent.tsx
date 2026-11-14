import { ProvidersManagementPage } from "@/presentation/Panel/Providers/ProvidersManagementPage";
import { StocksManagementPage } from "@/presentation/Panel/Stocks/StocksManagementPage";
import { UsersManagementPage } from "@/presentation/Panel/Users/UsersManagementPage";

type PanelPageContentProps = {
  page: string;
};

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="rounded-2xl border border-border bg-white px-4 py-10 text-center shadow-sm">
      <h1 className="text-lg font-bold text-foreground">{title}</h1>
      <p className="mt-2 text-sm text-muted">این بخش به‌زودی فعال می‌شود.</p>
    </div>
  );
}

export function PanelPageContent({ page }: PanelPageContentProps) {
  switch (page) {
    case "user-management":
      return <UsersManagementPage />;
    case "supplier-policies":
      return <ProvidersManagementPage />;
    case "inventory":
      return <StocksManagementPage />;
    case "dashboard":
      return <PlaceholderPage title="داشبورد مدیریت" />;
    case "donations":
      return <PlaceholderPage title="پیشنهادهای اهدایی" />;
    case "product-approvals":
      return <PlaceholderPage title="تأیید و انتشار کالا" />;
    case "barcode":
      return <PlaceholderPage title="بارکد و لیبل" />;
    case "product-editor":
      return <PlaceholderPage title="تعریف کالای جدید" />;
    case "adminorders":
      return <PlaceholderPage title="لیست سفارش‌های ارسالی" />;
    case "manager-queue":
      return <PlaceholderPage title="ثبت حواله خروج انبار" />;
    case "shipment-api":
      return <PlaceholderPage title="ثبت کد رهگیری مرسوله‌ها" />;
    case "groups":
      return <PlaceholderPage title="مدیریت گروه‌ها" />;
    case "payments":
      return <PlaceholderPage title="ثبت تعرفه خدمات" />;
    case "base-information":
      return <PlaceholderPage title="تعریف اطلاعات پایه" />;
    case "cms":
      return <PlaceholderPage title="محتوای سایت" />;
    case "integrations":
      return <PlaceholderPage title="API و رویدادها" />;
    case "products":
      return <PlaceholderPage title="لیست کالاها" />;
    case "admin-stock":
      return <PlaceholderPage title="موجودی و قفسه‌بندی" />;
    case "analytics":
      return <PlaceholderPage title="گزارش‌های مدیریتی" />;
    default:
      return <PlaceholderPage title="صفحه یافت نشد" />;
  }
}
