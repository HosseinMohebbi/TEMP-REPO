import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { AddProductToOutboundServiceInputDTO } from "../DTOs/Input/AddProductToOutboundServiceInputDTO";
import type { AddProductToOutboundServiceOutputDTO } from "../DTOs/Output/AddProductToOutboundServiceOutputDTO";
import type { IAddProductToOutboundService } from "../Interfaces/IAddProductToOutboundService";

export class AddProductToOutboundService implements IAddProductToOutboundService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Add = async (
    input: AddProductToOutboundServiceInputDTO,
  ): Promise<AddProductToOutboundServiceOutputDTO> => {
    if (!Number.isFinite(input.OrderId) || input.OrderId <= 0) {
      throw new Error("شناسه سفارش نامعتبر است.");
    }

    if (!Number.isFinite(input.ProductId) || input.ProductId <= 0) {
      throw new Error("شناسه محصول نامعتبر است.");
    }

    if (!Number.isFinite(input.StockId) || input.StockId <= 0) {
      throw new Error("شناسه انبار نامعتبر است.");
    }

    if (
      !Number.isFinite(input.StoragePositionId) ||
      input.StoragePositionId <= 0
    ) {
      throw new Error("شناسه موقعیت انبار نامعتبر است.");
    }

    if (!Number.isFinite(input.Count) || input.Count <= 0) {
      throw new Error("تعداد باید بیشتر از صفر باشد.");
    }

    if (!Number.isFinite(input.ColorId) || input.ColorId <= 0) {
      throw new Error("شناسه رنگ نامعتبر است.");
    }

    if (!Number.isFinite(input.SizeUnitId) || input.SizeUnitId < 0) {
      throw new Error("شناسه سایز نامعتبر است.");
    }

    const response = await this.repo.Stock.AddProductToOutbound({
      orderId: input.OrderId,
      productId: input.ProductId,
      count: input.Count,
      stockId: input.StockId,
      storagePositionId: input.StoragePositionId,
      colorId: input.ColorId,
      sizeUnitId: input.SizeUnitId,
    });

    if (!response) {
      throw new Error("ثبت کالا در خروج انبار ناموفق بود.");
    }

    return {
      StockOutboundItemId: response.stockOutboundItemId,
      StockOutboundId: response.stockOutboundId,
      Message: "کالا با موفقیت به خروج انبار اضافه شد.",
    };
  };
}
