/**
 * Path → Persian label templates.
 * Use `:param` in the key for dynamic segments; the same token in the
 * value is replaced with the actual path segment (e.g. product id).
 */
import { toPersianDigits } from "@/Application/utils/toPersianDigits";

export const PATH_LABELS: Record<string, string> = {
  "/panel": "داشبورد",
  // "/panel/donations": "پیشنهادهای اهدایی",
  "/panel/product-approvals": "تأیید و انتشار کالا",
  "/panel/createnewproduct": "تعریف کالای جدید",
  "/panel/lot-editor": "ثبت رسید انبار",
  "/panel/lot-editor/receipt/:id": "ثبت رسید انبار/رسید/:id",
  "/panel/orders": "لیست سفارش‌های ارسالی",
  "/panel/orders/:orderId": "لیست سفارش‌های ارسالی/جزئیات/:orderId",
  "/panel/stockoutbound": "ثبت حواله خروج انبار",
  "/panel/stockoutbound/order/:id": "ثبت حواله خروج انبار/جزئیات/:id",
  "/panel/stockoutbound/detail/:id": "ثبت حواله خروج انبار/جزئیات/:id",
  "/panel/stockoutbound/scan/:id": "ثبت حواله خروج انبار/اسکن بارکد/:id",
  "/panel/shipment-api": "ثبت کد رهگیری مرسوله‌ها",
  "/panel/shipment-api/:orderId": "ثبت کد رهگیری مرسوله‌ها/:orderId",
  "/panel/stockoutboundmanaging": "ثبت خروج از انبار",
  "/panel/stockoutboundmanaging/order/:id": "ثبت خروج از انبار/جزئیات/:id",
  "/panel/stockoutboundmanaging/detail/:id": "ثبت خروج از انبار/جزئیات/:id",
  "/panel/dispatch": "رهگیری سفارش‌ها",
  "/panel/users": "مدیریت کاربران",
  "/panel/groups": "مدیریت گروه‌ها",
  "/panel/inventory": "مدیریت انبار",
  "/panel/inventory/:stockId/storage-positions":
    "مدیریت انبار/:stockId/موقعیت‌های انبارش",
  "/panel/inventory/:stockId/managers": "مدیریت انبار/:stockId/انبارداران",
  "/panel/providers": "تعریف تأمین‌کننده / خیر",
  "/panel/payments": "ثبت تعرفه خدمات",
  "/panel/base-information": "تعریف اطلاعات پایه",
  "/panel/cms": "محتوای سایت",
  // "/panel/integrations": "API و رویدادها",
  "/panel/products": "لیست کالاها",
  "/panel/products/:productId": "جزئیات کالا/:productId",
  "/panel/shop": "فروشگاه کالاها",
  "/panel/shop/product/:id": "فروشگاه کالاها/مشاهده محصول/:id",
  "/panel/cart": "سبد خرید",
  "/panel/cart/review": "سبد خرید/نهایی کردن سفارش",
  "/panel/catalog": "کاتالوگ",
  "/panel/admin-stock": "موجودی و قفسه‌بندی",
  "/panel/admin-stock/:id": "موجودی و قفسه‌بندی/جزئیات کالا/:id",
  // "/panel/analytics": "گزارش‌های مدیریتی",
  "/panel/group-entry": "پروفایل گروه",
  "/panel/v3-orders": "پیگیری سفارش‌ها",
  "/panel/distribution": "گزارش توزیع",
  "/panel/support": "پشتیبانی",
  "/panel/donate": "ثبت اهدای کالا",
  // "/panel/impact": "گزارش اثرگذاری",
  "/panel/profile": "اطلاعات حساب",
  "/panel/sponsororders": "توزیع و سفارش‌ها",
};

const DEFAULT_PATH_LABEL = "پنل کاربری";

const PARAM_SEGMENT = /^:[A-Za-z_][A-Za-z0-9_]*$/;

function matchPathPattern(
  pathname: string,
  pattern: string,
): Record<string, string> | null {
  const pathParts = pathname.split("/").filter(Boolean);
  const patternParts = pattern.split("/").filter(Boolean);

  if (pathParts.length !== patternParts.length) {
    return null;
  }

  const params: Record<string, string> = {};

  for (let i = 0; i < patternParts.length; i += 1) {
    const patternPart = patternParts[i];
    const pathPart = pathParts[i];

    if (PARAM_SEGMENT.test(patternPart)) {
      params[patternPart.slice(1)] = pathPart;
      continue;
    }

    if (patternPart !== pathPart) {
      return null;
    }
  }

  return params;
}

/**
 * Resolves a pathname to its Persian label, preserving nested levels
 * and dynamic ids (e.g. /panel/products/10 → جزئیات کالا/10).
 */
export function getPathLabel(pathname: string): string {
  const normalized = pathname.replace(/\/$/, "") || "/panel";

  // Prefer longer / more specific patterns first
  const patterns = Object.keys(PATH_LABELS).sort(
    (a, b) => b.split("/").length - a.split("/").length || b.length - a.length,
  );

  for (const pattern of patterns) {
    const params = matchPathPattern(normalized, pattern);
    if (!params) {
      continue;
    }

    let label = PATH_LABELS[pattern];
    for (const [name, value] of Object.entries(params)) {
      const displayValue = name === "orderId" ? toPersianDigits(value) : value;
      label = label.replaceAll(`:${name}`, displayValue);
    }
    return label;
  }

  return DEFAULT_PATH_LABEL;
}
