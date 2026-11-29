import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { CreateStockReceiptServiceInputDTO } from "../DTOs/Input/CreateStockReceiptServiceInputDTO";
import type { CreateStockReceiptServiceOutputDTO } from "../DTOs/Output/CreateStockReceiptServiceOutputDTO";
import type { ICreateStockReceiptService } from "../Interfaces/ICreateStockReceiptService";

export class CreateStockReceiptService implements ICreateStockReceiptService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Create = async (
    input: CreateStockReceiptServiceInputDTO,
  ): Promise<CreateStockReceiptServiceOutputDTO> => {
    try {
      if (!input.EntryDate?.trim()) {
        throw new Error("تاریخ رسید الزامی است.");
      }

      if (!Number.isFinite(input.ProviderId) || input.ProviderId <= 0) {
        throw new Error("تأمین‌کننده نامعتبر است.");
      }

      if (!input.Items?.length) {
        throw new Error("حداقل یک قلم کالا باید ثبت شود.");
      }

      for (const item of input.Items) {
        if (!Number.isFinite(item.ProductId) || item.ProductId <= 0) {
          throw new Error("شناسه کالا نامعتبر است.");
        }
        if (!Number.isFinite(item.StockId) || item.StockId <= 0) {
          throw new Error("شناسه انبار نامعتبر است.");
        }
        if (
          !Number.isFinite(item.StoragePositionId) ||
          item.StoragePositionId <= 0
        ) {
          throw new Error("شناسه موقعیت انبارش نامعتبر است.");
        }
        if (!Number.isFinite(item.Count) || item.Count <= 0) {
          throw new Error("تعداد باید بیشتر از صفر باشد.");
        }
        if (!Number.isFinite(item.ColorId) || item.ColorId <= 0) {
          throw new Error("رنگ کالا نامعتبر است.");
        }
        if (!Number.isFinite(item.SizeUnitId) || item.SizeUnitId <= 0) {
          throw new Error("سایز کالا نامعتبر است.");
        }
      }

      const response = await this.repo.Stock.CreateReceipt({
        entryDate: input.EntryDate.trim(),
        providerId: input.ProviderId,
        delivererName: input.DelivererName?.trim() ?? "",
        sessionNumber: input.SessionNumber?.trim() ?? "",
        description: input.Description?.trim() || null,
        items: input.Items.map((item) => ({
          productId: item.ProductId,
          stockId: item.StockId,
          storagePositionId: item.StoragePositionId,
          count: item.Count,
          productUnit: item.ProductUnit,
          colorId: item.ColorId,
          sizeUnitId: item.SizeUnitId,
          description: item.Description?.trim() || null,
        })),
      });

      if (response == null) {
        throw new Error("ثبت رسید انبار ناموفق بود.");
      }

      return {
        Success: true,
        Message: "رسید انبار با موفقیت ثبت شد.",
        ReceiptId: response.receiptId ?? null,
        ProviderName: response.providerName ?? null,
        StockName: response.stockName ?? null,
        Products: (response.products ?? []).map((product) => ({
          ProductName: product.productName?.trim() || "یافت نشد",
          Count: product.count ?? 0,
        })),
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "ثبت رسید انبار ناموفق بود.",
        ReceiptId: null,
        ProviderName: null,
        StockName: null,
        Products: [],
      };
    }
  };
}
