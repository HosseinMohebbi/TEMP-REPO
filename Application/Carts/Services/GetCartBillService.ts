import { cookies } from "next/headers";
import { JwtService } from "@/Application/Auth/Services/JwtService";
import { ACCESS_TOKEN_COOKIE } from "@/Application/Auth/Services/RoleRoutesService";
import { PricingPolicy } from "@/Application/Domain/Enums/PricingPolicy";
import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { PeopleGroupWalletService } from "@/Application/PeopleGroups/Services/PeopleGroupWalletService";
import { GetProductForShopService } from "@/Application/Products/Services/GetProductForShopService";
import { GetProductProvidersService } from "@/Application/Products/Services/GetProductProvidersService";
import { GetProductsPricesService } from "@/Application/Products/Services/GetProductsPricesService";
import { GetUserService } from "@/Application/Users/Services/GetUserService";
import {
  GetCartService,
  type GetCartItemServiceOutputDTO,
} from "./GetCartService";

const NAME_IDENTIFIER_CLAIM =
  "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier";

export type GetCartBillProviderServiceOutputDTO = {
  ProviderId: number;
  ProviderName: string;
  OrderAmount: number;
  WalletBalance: number;
  WalletWithdrawableAmount: number;
  ApplicantPayableAmount: number;
  ServiceCost: number;
};

export type GetCartBillServiceOutputDTO = {
  CartId: number;
  TotalOrderAmount: number;
  WalletWithdrawableAmount: number;
  ApplicantPayableAmount: number;
  TotalServiceCost: number;
  BankPayableAmount: number;
  Providers: GetCartBillProviderServiceOutputDTO[];
};

type ProductBillMeta = {
  OurPrice: number;
  ServiceCost: number;
};

type ProviderBillMeta = {
  Name: string;
  PricingPolicy: PricingPolicy;
  Discount: number;
};

function emptyBill(cartId: number): GetCartBillServiceOutputDTO {
  return {
    CartId: cartId,
    TotalOrderAmount: 0,
    WalletWithdrawableAmount: 0,
    ApplicantPayableAmount: 0,
    TotalServiceCost: 0,
    BankPayableAmount: 0,
    Providers: [],
  };
}

function discountPercentage(
  pricingPolicy: PricingPolicy,
  discount: number,
): number {
  const percentage = pricingPolicy === PricingPolicy.FREE ? 100 : discount;
  if (percentage < 0) {
    return 0;
  }
  if (percentage > 100) {
    return 100;
  }
  return percentage;
}

function readUserIdFromPayload(
  payload: Record<string, unknown> | null,
): number {
  if (!payload) {
    return 0;
  }

  const raw =
    payload[NAME_IDENTIFIER_CLAIM] ??
    payload.nameid ??
    payload.sub ??
    payload.userId ??
    payload.UserId;
  const userId = Number(raw);
  return Number.isFinite(userId) && userId > 0 ? userId : 0;
}

export class GetCartBillService {
  constructor(private readonly http: IHttpMethod) {}

  Get = async (): Promise<GetCartBillServiceOutputDTO> => {
    const cart = await new GetCartService(this.http).Get();

    if (cart.Items.length === 0) {
      return emptyBill(cart.CartId);
    }

    const [productMetaById, providerMetaByKey, walletByProvider] =
      await Promise.all([
        this.loadProductMeta(cart.Items),
        this.loadProviderMeta(cart.Items),
        this.loadWalletBalances(cart.Items),
      ]);

    const remainingWallet = new Map(walletByProvider);
    let totalOrderAmount = 0;
    let walletWithdrawable = 0;
    let totalServiceCost = 0;
    const providerBills: GetCartBillProviderServiceOutputDTO[] = [];

    const itemsByProvider = new Map<number, GetCartItemServiceOutputDTO[]>();
    for (const item of cart.Items) {
      const current = itemsByProvider.get(item.ProviderId) ?? [];
      current.push(item);
      itemsByProvider.set(item.ProviderId, current);
    }

    const providerIds = [...itemsByProvider.keys()].sort((a, b) => a - b);

    for (const providerId of providerIds) {
      const items = itemsByProvider.get(providerId) ?? [];
      const provider = providerMetaByKey.get(providerId);
      const providerAmount = items.reduce((sum, item) => {
        const product = productMetaById.get(item.ProductId);
        return sum + (product?.OurPrice ?? 0) * item.Count;
      }, 0);
      const providerServiceCost = items.reduce((sum, item) => {
        const product = productMetaById.get(item.ProductId);
        return sum + (product?.ServiceCost ?? 0) * item.Count;
      }, 0);

      const policyShare = Math.floor(
        (providerAmount *
          discountPercentage(
            provider?.PricingPolicy ?? PricingPolicy.DISCOUNT,
            provider?.Discount ?? 0,
          )) /
          100,
      );
      const walletBalance = remainingWallet.get(providerId) ?? 0;
      let withdrawable =
        policyShare < walletBalance ? policyShare : walletBalance;
      if (withdrawable < 0) {
        withdrawable = 0;
      }

      remainingWallet.set(providerId, walletBalance - withdrawable);

      const providerApplicantPayable = providerAmount - withdrawable;

      totalOrderAmount += providerAmount;
      walletWithdrawable += withdrawable;
      totalServiceCost += providerServiceCost;

      providerBills.push({
        ProviderId: providerId,
        ProviderName: provider?.Name || `تأمین‌کننده #${providerId}`,
        OrderAmount: providerAmount,
        WalletBalance: walletBalance,
        WalletWithdrawableAmount: withdrawable,
        ApplicantPayableAmount: providerApplicantPayable,
        ServiceCost: providerServiceCost,
      });
    }

    const applicantPayable = totalOrderAmount - walletWithdrawable;

    return {
      CartId: cart.CartId,
      TotalOrderAmount: totalOrderAmount,
      WalletWithdrawableAmount: walletWithdrawable,
      ApplicantPayableAmount: applicantPayable,
      TotalServiceCost: totalServiceCost,
      BankPayableAmount: applicantPayable + totalServiceCost,
      Providers: providerBills,
    };
  };

  private loadProductMeta = async (
    items: GetCartItemServiceOutputDTO[],
  ): Promise<Map<number, ProductBillMeta>> => {
    const productIds = [...new Set(items.map((item) => item.ProductId))];
    const [pricesResult, ...shops] = await Promise.all([
      new GetProductsPricesService(this.http)
        .GetPrices({ ProductIds: productIds })
        .catch(() => ({ Items: [] })),
      ...productIds.map((productId) =>
        new GetProductForShopService(this.http)
          .GetForShop({ ProductId: productId })
          .catch(() => null),
      ),
    ]);

    const priceByProductId = new Map<number, number>();
    for (const price of pricesResult.Items) {
      priceByProductId.set(price.Id, price.OurPrice);
    }

    const productMetaById = new Map<number, ProductBillMeta>();
    productIds.forEach((productId, index) => {
      productMetaById.set(productId, {
        OurPrice: priceByProductId.get(productId) ?? 0,
        ServiceCost: shops[index]?.ServiceCostGroup?.Price ?? 0,
      });
    });

    return productMetaById;
  };

  private loadProviderMeta = async (
    items: GetCartItemServiceOutputDTO[],
  ): Promise<Map<number, ProviderBillMeta>> => {
    const productIds = [...new Set(items.map((item) => item.ProductId))];
    const providerResults = await Promise.all(
      productIds.map((productId) =>
        new GetProductProvidersService(this.http)
          .GetProviders({ ProductId: productId })
          .catch(() => null),
      ),
    );

    const providerMetaByKey = new Map<number, ProviderBillMeta>();
    for (const result of providerResults) {
      for (const provider of result?.Providers ?? []) {
        if (!providerMetaByKey.has(provider.Id)) {
          providerMetaByKey.set(provider.Id, {
            Name: provider.Name.trim(),
            PricingPolicy: provider.PricingPolicy.PricingPolicy,
            Discount: provider.PricingPolicy.Discount,
          });
        }
      }
    }

    return providerMetaByKey;
  };

  private loadWalletBalances = async (
    items: GetCartItemServiceOutputDTO[],
  ): Promise<Map<number, number>> => {
    const peopleGroupId = await this.loadPeopleGroupId();
    const providerIds = [...new Set(items.map((item) => item.ProviderId))];
    const balances = new Map<number, number>();

    if (peopleGroupId <= 0) {
      for (const providerId of providerIds) {
        balances.set(providerId, 0);
      }
      return balances;
    }

    const walletService = new PeopleGroupWalletService(this.http);
    await Promise.all(
      providerIds.map(async (providerId) => {
        try {
          const result = await walletService.GetBalance({
            PeopleGroupId: peopleGroupId,
            ProviderId: providerId,
          });
          balances.set(providerId, Math.max(0, Number(result.Balance) || 0));
        } catch {
          balances.set(providerId, 0);
        }
      }),
    );

    return balances;
  };

  private loadPeopleGroupId = async (): Promise<number> => {
    try {
      const accessToken = (await cookies()).get(ACCESS_TOKEN_COOKIE)?.value;
      if (!accessToken) {
        return 0;
      }

      const { Payload } = new JwtService().DecodePayload({
        Token: accessToken,
      });
      const userId = readUserIdFromPayload(
        Payload as Record<string, unknown> | null,
      );
      if (userId <= 0) {
        return 0;
      }

      const user = await new GetUserService(this.http).GetById(userId);
      const peopleGroupId = Number(user.PeopleGroupId);
      return Number.isFinite(peopleGroupId) && peopleGroupId > 0
        ? peopleGroupId
        : 0;
    } catch {
      return 0;
    }
  };
}
