import { ProviderType } from "@/Application/Domain/Enums/ProviderType";

/** Provider types that can own a people-group wallet (تأمین‌کننده). */
const WALLET_SUPPLIER_PROVIDER_TYPES = new Set<number>([
  ProviderType.COMPANY,
  ProviderType.BERESAN,
]);

export function isWalletSupplierProvider(type: number | null | undefined): boolean {
  return type != null && WALLET_SUPPLIER_PROVIDER_TYPES.has(type);
}
