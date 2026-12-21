import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { toPersianDigits } from "@/Application/utils/toPersianDigits";
import { CreateCartItemService } from "@/Application/Carts/Services/CreateCartItemService";
import { ReduceCartItemService } from "@/Application/Carts/Services/ReduceCartItemService";
import { GetProductAvailableCountBySizeColorProviderService } from "@/Application/Products/Services/GetProductAvailableCountBySizeColorProviderService";

export type SetCartItemCountServiceInputDTO = {
  CartItemId: number;
  ProductId: number;
  ProviderId: number;
  ColorId: number;
  SizeUnitId: number;
  CurrentCount: number;
  NextCount: number;
};

export class SetCartItemCountService {
  constructor(private readonly http: IHttpMethod) {}

  SetCount = async (input: SetCartItemCountServiceInputDTO) => {
    const cartItemId = Number(input.CartItemId);
    const productId = Number(input.ProductId);
    const providerId = Number(input.ProviderId);
    const colorId = Number(input.ColorId);
    const sizeUnitId = Number(input.SizeUnitId);
    const currentCount = Math.floor(Number(input.CurrentCount));
    const requestedCount = Math.floor(Number(input.NextCount));

    if (!Number.isFinite(cartItemId) || cartItemId <= 0) {
      throw new Error("شناسه آیتم سبد نامعتبر است.");
    }
    if (!Number.isFinite(currentCount) || currentCount <= 0) {
      throw new Error("تعداد فعلی آیتم سبد نامعتبر است.");
    }
    if (!Number.isFinite(requestedCount) || requestedCount <= 0) {
      throw new Error("تعداد باید بیشتر از صفر باشد.");
    }

    const available =
      await new GetProductAvailableCountBySizeColorProviderService(
        this.http,
      ).GetAvailableCount({
        ProductId: productId,
        ColorId: colorId,
        SizeUnitId: sizeUnitId,
        ProviderId: providerId,
      });

    const maxAvailable = Math.max(0, available.MaxAvailable);
    if (maxAvailable <= 0) {
      throw new Error("موجودی این کالا کافی نیست.");
    }
    if (requestedCount > maxAvailable) {
      throw new Error(
        `تعداد نمی‌تواند بیشتر از موجودی (${toPersianDigits(maxAvailable)}) باشد.`,
      );
    }

    if (requestedCount === currentCount) {
      return { Count: currentCount, MaxAvailable: maxAvailable };
    }

    if (requestedCount > currentCount) {
      await new CreateCartItemService(this.http).CreateItem({
        ProductId: productId,
        ProviderId: providerId,
        ColorId: colorId,
        SizeUnitId: sizeUnitId,
        Count: requestedCount - currentCount,
      });
      return { Count: requestedCount, MaxAvailable: maxAvailable };
    }

    const reduceService = new ReduceCartItemService(this.http);
    for (let count = currentCount; count > requestedCount; count -= 1) {
      await reduceService.Reduce(cartItemId);
    }

    return { Count: requestedCount, MaxAvailable: maxAvailable };
  };
}
