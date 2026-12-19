import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { GetProductAllColorsAndSizesService } from "@/Application/Products/Services/GetProductAllColorsAndSizesService";
import { GetProductAvailableCountBySizeColorProviderService } from "@/Application/Products/Services/GetProductAvailableCountBySizeColorProviderService";
import { GetProductForShopService } from "@/Application/Products/Services/GetProductForShopService";
import { GetProductProvidersService } from "@/Application/Products/Services/GetProductProvidersService";
import { GetProductsPricesService } from "@/Application/Products/Services/GetProductsPricesService";
import { getProductUnitCount } from "@/Application/Products/Services/GetProductUnitCount";
import type {
  GetCartPageItemServiceOutputDTO,
  GetCartPageServiceOutputDTO,
} from "../DTOs/Output/GetCartPageServiceOutputDTO";
import {
  GetCartService,
  type GetCartItemServiceOutputDTO,
} from "./GetCartService";

type ProductMeta = {
  Name: string;
  ImageFileId: number | null;
  ServiceCost: number;
  Colors: Map<number, string>;
  Sizes: Map<number, string>;
  Providers: Map<number, string>;
  UnitCount: number;
};

type PriceMeta = {
  OurPrice: number;
  RealPrice: number;
};

function itemKey(item: GetCartItemServiceOutputDTO): string {
  return `${item.ProductId}-${item.ProviderId}-${item.ColorId}-${item.SizeUnitId}`;
}

function collectProviderIdsByProduct(
  items: GetCartItemServiceOutputDTO[],
): Map<number, number[]> {
  const providerIdsByProduct = new Map<number, number[]>();

  for (const item of items) {
    const current = providerIdsByProduct.get(item.ProductId) ?? [];
    if (!current.includes(item.ProviderId)) {
      current.push(item.ProviderId);
    }
    providerIdsByProduct.set(item.ProductId, current);
  }

  return providerIdsByProduct;
}

export class GetCartPageService {
  constructor(private readonly http: IHttpMethod) {}

  Get = async (): Promise<GetCartPageServiceOutputDTO> => {
    const cart = await new GetCartService(this.http).Get();

    if (cart.Items.length === 0) {
      return {
        CartId: cart.CartId,
        Items: [],
      };
    }

    const items = await this.loadDisplayItems(cart.Items);

    return {
      CartId: cart.CartId,
      Items: items,
    };
  };

  private loadDisplayItems = async (
    items: GetCartItemServiceOutputDTO[],
  ): Promise<GetCartPageItemServiceOutputDTO[]> => {
    const productIds = [...new Set(items.map((item) => item.ProductId))];
    const providerIdsByProduct = collectProviderIdsByProduct(items);

    const [pricesResult, ...productResults] = await Promise.all([
      new GetProductsPricesService(this.http)
        .GetPrices({ ProductIds: productIds })
        .catch(() => ({ Items: [] })),
      ...productIds.map(async (productId) => {
        const providerIds = providerIdsByProduct.get(productId) ?? [];

        const [shop, providers, ...colorsAndSizesResults] = await Promise.all([
          new GetProductForShopService(this.http)
            .GetForShop({ ProductId: productId })
            .catch(() => null),
          new GetProductProvidersService(this.http)
            .GetProviders({ ProductId: productId })
            .catch(() => null),
          ...providerIds.map((providerId) =>
            new GetProductAllColorsAndSizesService(this.http)
              .GetAllColorsAndSizes({
                ProductId: productId,
                ProviderId: providerId,
              })
              .catch(() => null),
          ),
        ]);

        const colors = new Map<number, string>();
        const sizes = new Map<number, string>();

        for (const colorsAndSizes of colorsAndSizesResults) {
          for (const color of colorsAndSizes?.Colors ?? []) {
            colors.set(color.Id, color.Name);
            for (const size of color.Sizes ?? []) {
              sizes.set(size.Id, size.Name);
            }
          }
        }

        const providersMap = new Map<number, string>();
        for (const provider of providers?.Providers ?? []) {
          providersMap.set(provider.Id, provider.Name);
        }

        const mainImage =
          shop?.Images.find((image) => image.IsMain) ?? shop?.Images[0];

        return {
          ProductId: productId,
          Meta: {
            Name: shop?.Name?.trim() || `کالا #${productId}`,
            ImageFileId: mainImage?.FileId ?? null,
            ServiceCost: shop?.ServiceCostGroup?.Price ?? 0,
            Colors: colors,
            Sizes: sizes,
            Providers: providersMap,
            UnitCount: getProductUnitCount(shop?.ProductUnit ?? null),
          } satisfies ProductMeta,
        };
      }),
    ]);

    const productMetaById = new Map<number, ProductMeta>();
    for (const result of productResults) {
      productMetaById.set(result.ProductId, result.Meta);
    }

    const priceByProductId = new Map<number, PriceMeta>();
    for (const price of pricesResult.Items) {
      priceByProductId.set(price.Id, {
        OurPrice: price.OurPrice,
        RealPrice: price.RealPrice,
      });
    }

    const availableService =
      new GetProductAvailableCountBySizeColorProviderService(this.http);
    const availableEntries = await Promise.all(
      items.map(async (item) => {
        try {
          const result = await availableService.GetAvailableCount({
            ProductId: item.ProductId,
            ColorId: item.ColorId,
            SizeUnitId: item.SizeUnitId,
            ProviderId: item.ProviderId,
          });
          return [itemKey(item), result.MaxAvailable] as const;
        } catch {
          return [itemKey(item), 0] as const;
        }
      }),
    );
    const maxAvailableByKey = new Map(availableEntries);

    return items.map((item) => {
      const meta = productMetaById.get(item.ProductId);
      const price = priceByProductId.get(item.ProductId);
      const unitPrice = price?.OurPrice ?? 0;
      const serviceCost = meta?.ServiceCost ?? 0;
      const maxAvailable = maxAvailableByKey.get(itemKey(item)) ?? null;

      return {
        CartItemId: item.CartItemId,
        ProductId: item.ProductId,
        ProviderId: item.ProviderId,
        ColorId: item.ColorId,
        SizeUnitId: item.SizeUnitId,
        Count: item.Count,
        UnitCount: meta?.UnitCount ?? 1,
        NeedyPersonIds: item.NeedyPersonIds,
        NeedyPeople: item.NeedyPeople,
        ProductName: meta?.Name || `کالا #${item.ProductId}`,
        ImageFileId: meta?.ImageFileId ?? null,
        ProviderName:
          meta?.Providers.get(item.ProviderId) ||
          `تأمین‌کننده #${item.ProviderId}`,
        ColorName: meta?.Colors.get(item.ColorId) || `رنگ #${item.ColorId}`,
        SizeName:
          meta?.Sizes.get(item.SizeUnitId) || `سایز #${item.SizeUnitId}`,
        UnitPrice: unitPrice,
        ServiceCost: serviceCost,
        FinalPrice: (unitPrice + serviceCost) * item.Count,
        MaxAvailable: maxAvailable,
        IncreaseDisabled: maxAvailable != null && item.Count >= maxAvailable,
      };
    });
  };
}
