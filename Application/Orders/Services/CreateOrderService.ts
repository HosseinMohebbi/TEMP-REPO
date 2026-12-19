import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import type { CreateOrderRequestItem } from "@/Application/Repos/Order/Models/Requests/CreateOrderRequest";
import type { CreateOrderCartItem } from "@/Domain/CartContext";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { CreateOrderInputDTO } from "../DTOs/Inputs/CreateOrderInputDTO";
import type { CreateOrderOutputDTO } from "../DTOs/Outputs/CreateOrderOutputDTO";
import type { ICreateOrderService } from "../Interfaces/ICreateOrderService";

function lineLabel(item: CreateOrderCartItem): string {
  return `کالا #${item.productId} / تأمین‌کننده #${item.providerId}`;
}

export class CreateOrderService implements ICreateOrderService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Create = async (input: CreateOrderInputDTO): Promise<CreateOrderOutputDTO> => {
    const rawItems = input.Cart?.items ?? [];
    if (rawItems.length === 0) {
      throw new Error("سبد خرید خالی است.");
    }

    if (!input.AcceptTerms) {
      throw new Error("پذیرش شرایط و قوانین برای ثبت سفارش الزامی است.");
    }

    const address = input.Address;
    if (!address) {
      throw new Error("آدرس سفارش الزامی است.");
    }

    const receiverName = address.ReceiverName?.trim() ?? "";
    const receiverPhoneNumber = address.ReceiverPhoneNumber?.trim() ?? "";
    const postalCode = address.PostalCode?.trim() ?? "";
    const addressText = address.Address?.trim() ?? "";
    const cityId = Number(address.CityId);
    const provinceId = Number(address.ProvinceId);

    if (!receiverName) {
      throw new Error("نام گیرنده الزامی است.");
    }
    if (!receiverPhoneNumber) {
      throw new Error("شماره موبایل گیرنده الزامی است.");
    }
    if (!Number.isFinite(provinceId) || provinceId <= 0) {
      throw new Error("شناسه استان نامعتبر است.");
    }
    if (!Number.isFinite(cityId) || cityId <= 0) {
      throw new Error("شناسه شهر نامعتبر است.");
    }
    if (!postalCode) {
      throw new Error("کد پستی الزامی است.");
    }
    if (!addressText) {
      throw new Error("آدرس الزامی است.");
    }

    const items: CreateOrderRequestItem[] = [];

    for (const raw of rawItems) {
      const productId = Number(raw.productId);
      const providerId = Number(raw.providerId);
      const count = Math.floor(Number(raw.count));
      const colorId = Number(raw.colorId);
      const sizeUnitId = Number(raw.sizeUnitId);
      const needyPersonIds = (raw.needyPersonIds ?? [])
        .map(Number)
        .filter((id) => Number.isFinite(id) && id > 0);

      if (!Number.isFinite(productId) || productId <= 0) {
        throw new Error("شناسه کالا نامعتبر است.");
      }
      if (!Number.isFinite(providerId) || providerId <= 0) {
        throw new Error(`شناسه تأمین‌کننده برای ${lineLabel(raw)} نامعتبر است.`);
      }
      if (!Number.isFinite(count) || count <= 0) {
        throw new Error(`تعداد سفارش برای ${lineLabel(raw)} نامعتبر است.`);
      }
      if (!Number.isFinite(colorId) || colorId <= 0) {
        throw new Error(`رنگ برای ${lineLabel(raw)} انتخاب نشده است.`);
      }
      if (!Number.isFinite(sizeUnitId) || sizeUnitId < 0) {
        throw new Error(`سایز برای ${lineLabel(raw)} انتخاب نشده است.`);
      }

      items.push({
        productId,
        providerId,
        count,
        colorId,
        sizeUnitId,
        needyPersonIds,
      });
    }

    const availability = await Promise.all(
      items.map(async (item) => {
        try {
          const result =
            await this.repo.Product.GetAvailableCountBySizeColorProvider({
              productId: item.productId,
              colorId: item.colorId,
              sizeUnitId: item.sizeUnitId,
              providerId: item.providerId,
            });
          return {
            item,
            maxAvailable: Math.max(0, Number(result.maxAvailable) || 0),
          };
        } catch {
          throw new Error(
            `بررسی موجودی برای کالا #${item.productId} ناموفق بود.`,
          );
        }
      }),
    );

    for (const entry of availability) {
      if (entry.item.count > entry.maxAvailable) {
        throw new Error(
          `موجودی کافی برای کالا #${entry.item.productId} نیست. حداکثر قابل سفارش: ${entry.maxAvailable}`,
        );
      }
    }

    const response = await this.repo.Order.Create({
      acceptTerms: true,
      address: {
        receiverName,
        receiverPhoneNumber,
        cityId,
        provinceId,
        postalCode,
        address: addressText,
      },
      items,
    });

    return {
      OrderId: response.orderId,
      Status: response.status,
      TotalCost: response.totalCost,
      WalletPaidAmount: response.walletPaidAmount,
      BankPaidAmount: response.bankPaidAmount,
      TotalServiceCost: response.totalServiceCost,
    };
  };
}
