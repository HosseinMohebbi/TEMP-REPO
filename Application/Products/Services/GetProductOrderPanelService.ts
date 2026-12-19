import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { GetCartService } from "@/Application/Carts/Services/GetCartService";
import type { GetProductOrderPanelServiceInputDTO } from "../DTOs/Input/GetProductOrderPanelServiceInputDTO";
import type {
  GetProductOrderPanelOptionServiceOutputDTO,
  GetProductOrderPanelProviderServiceOutputDTO,
  GetProductOrderPanelServiceOutputDTO,
} from "../DTOs/Output/GetProductOrderPanelServiceOutputDTO";
import { GetProductAllColorsAndSizesService } from "./GetProductAllColorsAndSizesService";
import { GetProductAvailableCountBySizeColorProviderService } from "./GetProductAvailableCountBySizeColorProviderService";
import { GetProductForShopService } from "./GetProductForShopService";
import { GetProductProvidersService } from "./GetProductProvidersService";

type QueryValue = string | string[] | number | null | undefined;

type ColorOption = {
  Id: number;
  Name: string;
  Count: number;
  Sizes: Array<{ Id: number; Name: string; Count: number }>;
};

function readQueryValue(value: QueryValue): string {
  if (Array.isArray(value)) {
    return value[0] ?? "";
  }

  if (typeof value === "number") {
    return Number.isFinite(value) ? String(value) : "";
  }

  return typeof value === "string" ? value : "";
}

function parsePositiveInt(value: QueryValue): number {
  const parsed = Number(readQueryValue(value));
  if (!Number.isFinite(parsed)) {
    return 0;
  }

  const normalized = Math.floor(parsed);
  return normalized > 0 ? normalized : 0;
}

function parseCount(value: QueryValue): number {
  const parsed = parsePositiveInt(value);
  return parsed > 0 ? parsed : 1;
}

function productHref(
  productId: number,
  params: {
    providerId?: number;
    colorId?: number;
    sizeUnitId?: number;
    count?: number;
  },
): string {
  const search = new URLSearchParams();

  if (params.providerId && params.providerId > 0) {
    search.set("providerId", String(params.providerId));
  }
  if (params.colorId && params.colorId > 0) {
    search.set("colorId", String(params.colorId));
  }
  if (params.sizeUnitId && params.sizeUnitId > 0) {
    search.set("sizeUnitId", String(params.sizeUnitId));
  }
  if (params.count && params.count > 1) {
    search.set("count", String(params.count));
  }

  const query = search.toString();
  return query
    ? `/panel/shop/product/${productId}?${query}`
    : `/panel/shop/product/${productId}`;
}

function emptyPanel(
  productId: number,
  extras?: Partial<GetProductOrderPanelServiceOutputDTO>,
): GetProductOrderPanelServiceOutputDTO {
  return {
    ProductId: productId,
    Providers: [],
    ProvidersError: null,
    HasSelectedProvider: false,
    ColorsError: null,
    Colors: [],
    Sizes: [],
    SelectedProviderId: 0,
    SelectedProviderName: "—",
    SelectedColorId: 0,
    SelectedColorName: "",
    SelectedSizeUnitId: 0,
    SelectedSizeName: "",
    MaxAvailable: null,
    Quantity: 1,
    InCart: false,
    CartItemId: 0,
    CanChangeQuantity: false,
    CanAddToCart: false,
    IncreaseDisabled: true,
    DecreaseDisabled: true,
    IncreaseHref: productHref(productId, {}),
    DecreaseHref: productHref(productId, {}),
    ProductPrice: 0,
    GroupWalletBalance: 0,
    ApplicantPayable: 0,
    ServiceGroupCost: 0,
    ...extras,
  };
}

export class GetProductOrderPanelService {
  constructor(private readonly http: IHttpMethod) {}

  Get = async (
    input: GetProductOrderPanelServiceInputDTO,
  ): Promise<GetProductOrderPanelServiceOutputDTO> => {
    const productId = Number(input.ProductId);
    if (!Number.isFinite(productId) || productId <= 0) {
      throw new Error("شناسه کالا نامعتبر است.");
    }

    const requestedProviderId = parsePositiveInt(input.ProviderId);
    const requestedColorId = parsePositiveInt(input.ColorId);
    const requestedSizeUnitId = parsePositiveInt(input.SizeUnitId);
    const requestedCount = parseCount(input.Count);

    const [serviceGroupCost, providersResult] = await Promise.all([
      this.loadServiceGroupCost(productId),
      this.loadProviders(productId),
    ]);

    if (providersResult.error) {
      return emptyPanel(productId, {
        ProvidersError: providersResult.error,
        ServiceGroupCost: serviceGroupCost,
      });
    }

    const providers: GetProductOrderPanelProviderServiceOutputDTO[] =
      providersResult.providers.map((provider, index) => {
        const name = provider.Name.trim() || `تأمین‌کننده ${index + 1}`;
        return {
          Id: provider.Id,
          Name: name,
          InStock: provider.InStock,
          MaxOrdersCount: provider.MaxOrdersCount,
          AvailableBalance: provider.AvailableBalance,
          ApplicantPrice: provider.ApplicantPrice,
          Selected: provider.Id === requestedProviderId,
          Href: productHref(productId, { providerId: provider.Id }),
        };
      });

    const selectedProvider =
      providers.find((provider) => provider.Selected) ?? null;

    if (!selectedProvider) {
      return emptyPanel(productId, {
        Providers: providers,
        ServiceGroupCost: serviceGroupCost,
      });
    }

    const colorsResult = await this.loadColors(productId, selectedProvider.Id);
    if (colorsResult.error) {
      return emptyPanel(productId, {
        Providers: providers,
        HasSelectedProvider: true,
        ColorsError: colorsResult.error,
        SelectedProviderId: selectedProvider.Id,
        SelectedProviderName: selectedProvider.Name,
        ProductPrice:
          selectedProvider.AvailableBalance + selectedProvider.ApplicantPrice,
        GroupWalletBalance: selectedProvider.AvailableBalance,
        ApplicantPayable: selectedProvider.ApplicantPrice,
        ServiceGroupCost: serviceGroupCost,
        IncreaseHref: productHref(productId, {
          providerId: selectedProvider.Id,
        }),
        DecreaseHref: productHref(productId, {
          providerId: selectedProvider.Id,
        }),
      });
    }

    const colors = colorsResult.colors;
    const selectedColor =
      colors.find((color) => color.Id === requestedColorId) ?? colors[0] ?? null;
    const sizes = selectedColor?.Sizes ?? [];
    const selectedSize =
      sizes.find((size) => size.Id === requestedSizeUnitId) ?? sizes[0] ?? null;

    const selectedColorId = selectedColor?.Id ?? 0;
    const selectedSizeUnitId = selectedSize?.Id ?? 0;
    const hasVariant = selectedColorId > 0 && selectedSizeUnitId > 0;

    const maxAvailable = hasVariant
      ? await this.loadMaxAvailable({
          productId,
          colorId: selectedColorId,
          sizeUnitId: selectedSizeUnitId,
          providerId: selectedProvider.Id,
          providerMax: selectedProvider.MaxOrdersCount,
          sizeCount: selectedSize?.Count ?? 0,
        })
      : null;

    const cartItem = hasVariant
      ? await this.findCartItem({
          productId,
          providerId: selectedProvider.Id,
          colorId: selectedColorId,
          sizeUnitId: selectedSizeUnitId,
        })
      : null;

    const inCart = cartItem != null;
    const canChangeQuantity =
      hasVariant && maxAvailable != null && maxAvailable > 0;

    let quantity = 1;
    if (inCart) {
      quantity = cartItem.Count;
    } else if (canChangeQuantity) {
      quantity = Math.min(requestedCount, maxAvailable);
    }

    const increaseDisabled =
      !canChangeQuantity || quantity >= (maxAvailable ?? 0);
    const decreaseDisabled = inCart ? false : !canChangeQuantity || quantity <= 1;

    const variantParams = {
      providerId: selectedProvider.Id,
      colorId: selectedColorId,
      sizeUnitId: selectedSizeUnitId,
    };

    const colorOptions: GetProductOrderPanelOptionServiceOutputDTO[] =
      colors.map((color) => ({
        Id: color.Id,
        Name: color.Name,
        Count: color.Count,
        Selected: color.Id === selectedColorId,
        Href: productHref(productId, {
          providerId: selectedProvider.Id,
          colorId: color.Id,
        }),
      }));

    const sizeOptions: GetProductOrderPanelOptionServiceOutputDTO[] = sizes.map(
      (size) => ({
        Id: size.Id,
        Name: size.Name,
        Count: size.Count,
        Selected: size.Id === selectedSizeUnitId,
        Href: productHref(productId, {
          providerId: selectedProvider.Id,
          colorId: selectedColorId,
          sizeUnitId: size.Id,
        }),
      }),
    );

    return {
      ProductId: productId,
      Providers: providers,
      ProvidersError: null,
      HasSelectedProvider: true,
      ColorsError: null,
      Colors: colorOptions,
      Sizes: sizeOptions,
      SelectedProviderId: selectedProvider.Id,
      SelectedProviderName: selectedProvider.Name,
      SelectedColorId: selectedColorId,
      SelectedColorName: selectedColor?.Name ?? "",
      SelectedSizeUnitId: selectedSizeUnitId,
      SelectedSizeName: selectedSize?.Name ?? "",
      MaxAvailable: maxAvailable,
      Quantity: quantity,
      InCart: inCart,
      CartItemId: cartItem?.CartItemId ?? 0,
      CanChangeQuantity: canChangeQuantity,
      CanAddToCart: canChangeQuantity && quantity > 0,
      IncreaseDisabled: increaseDisabled,
      DecreaseDisabled: decreaseDisabled,
      IncreaseHref: productHref(productId, {
        ...variantParams,
        count: Math.min(quantity + 1, maxAvailable ?? quantity + 1),
      }),
      DecreaseHref: productHref(productId, {
        ...variantParams,
        count: Math.max(1, quantity - 1),
      }),
      ProductPrice:
        selectedProvider.AvailableBalance + selectedProvider.ApplicantPrice,
      GroupWalletBalance: selectedProvider.AvailableBalance,
      ApplicantPayable: selectedProvider.ApplicantPrice,
      ServiceGroupCost: serviceGroupCost,
    };
  };

  private loadServiceGroupCost = async (productId: number): Promise<number> => {
    try {
      const product = await new GetProductForShopService(this.http).GetForShop({
        ProductId: productId,
      });
      return product.ServiceCostGroup?.Price ?? 0;
    } catch {
      return 0;
    }
  };

  private loadProviders = async (productId: number) => {
    try {
      const result = await new GetProductProvidersService(
        this.http,
      ).GetProviders({ ProductId: productId });

      return {
        error: null as string | null,
        providers: (result.Providers ?? []).filter(
          (provider) => Number.isFinite(provider.Id) && provider.Id > 0,
        ),
      };
    } catch (error) {
      return {
        error:
          error instanceof Error
            ? error.message
            : "بارگذاری منابع تأمین ناموفق بود.",
        providers: [],
      };
    }
  };

  private loadColors = async (productId: number, providerId: number) => {
    try {
      const result = await new GetProductAllColorsAndSizesService(
        this.http,
      ).GetAllColorsAndSizes({
        ProductId: productId,
        ProviderId: providerId,
      });

      const colors: ColorOption[] = (result.Colors ?? [])
        .filter((color) => Number.isFinite(color.Id) && color.Id > 0)
        .map((color) => ({
          Id: color.Id,
          Name: color.Name?.trim() || `رنگ ${color.Id}`,
          Count: color.Count ?? 0,
          Sizes: (color.Sizes ?? [])
            .filter((size) => Number.isFinite(size.Id) && size.Id > 0)
            .map((size) => ({
              Id: size.Id,
              Name: size.Name?.trim() || `سایز ${size.Id}`,
              Count: size.Count ?? 0,
            })),
        }));

      return { error: null as string | null, colors };
    } catch (error) {
      return {
        error:
          error instanceof Error
            ? error.message
            : "بارگذاری رنگ و سایز ناموفق بود.",
        colors: [] as ColorOption[],
      };
    }
  };

  private loadMaxAvailable = async (input: {
    productId: number;
    colorId: number;
    sizeUnitId: number;
    providerId: number;
    providerMax: number;
    sizeCount: number;
  }): Promise<number> => {
    const providerMax = Number(input.providerMax);

    try {
      const result =
        await new GetProductAvailableCountBySizeColorProviderService(
          this.http,
        ).GetAvailableCount({
          ProductId: input.productId,
          ColorId: input.colorId,
          SizeUnitId: input.sizeUnitId,
          ProviderId: input.providerId,
        });

      const apiMax = Math.max(0, result.MaxAvailable);
      return Number.isFinite(providerMax) && providerMax > 0
        ? Math.min(apiMax, providerMax)
        : apiMax;
    } catch {
      const fallback =
        Number.isFinite(providerMax) && providerMax > 0
          ? Math.min(input.sizeCount, providerMax)
          : input.sizeCount;
      return Math.max(0, fallback);
    }
  };

  private findCartItem = async (input: {
    productId: number;
    providerId: number;
    colorId: number;
    sizeUnitId: number;
  }) => {
    try {
      const cart = await new GetCartService(this.http).Get();
      return (
        cart.Items.find(
          (item) =>
            item.ProductId === input.productId &&
            item.ProviderId === input.providerId &&
            item.ColorId === input.colorId &&
            item.SizeUnitId === input.sizeUnitId,
        ) ?? null
      );
    } catch {
      return null;
    }
  };
}
