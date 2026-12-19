import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";

export type CreateCartItemServiceInputDTO = {
  ProductId: number;
  ProviderId: number;
  ColorId: number;
  SizeUnitId: number;
  Count: number;
};

export class CreateCartItemService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  CreateItem = async (input: CreateCartItemServiceInputDTO) => {
    const productId = Number(input.ProductId);
    const providerId = Number(input.ProviderId);
    const colorId = Number(input.ColorId);
    const sizeUnitId = Number(input.SizeUnitId);
    const count = Math.floor(Number(input.Count));

    if (!Number.isFinite(productId) || productId <= 0) {
      throw new Error("شناسه کالا نامعتبر است.");
    }
    if (!Number.isFinite(providerId) || providerId <= 0) {
      throw new Error("شناسه تأمین‌کننده نامعتبر است.");
    }
    if (!Number.isFinite(colorId) || colorId <= 0) {
      throw new Error("شناسه رنگ نامعتبر است.");
    }
    if (!Number.isFinite(sizeUnitId) || sizeUnitId < 0) {
      throw new Error("شناسه سایز نامعتبر است.");
    }
    if (!Number.isFinite(count) || count <= 0) {
      throw new Error("تعداد باید بیشتر از صفر باشد.");
    }

    const response = await this.repo.Cart.CreateItem({
      productId,
      providerId,
      colorId,
      sizeUnitId,
      count,
    });

    return {
      CartId: response.cartId,
      ItemId: response.itemId,
      ProductName: response.productName,
      ProductColor: response.productColor,
      SizeName: response.sizeName,
      Count: response.count,
    };
  };
}
