import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";

export type PeopleGroupWalletMutationResult = {
  Success: boolean;
  Message: string;
};

export class PeopleGroupWalletService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  CreateWallet = async (input: {
    PeopleGroupId: number;
    ProviderId: number;
  }): Promise<PeopleGroupWalletMutationResult & { WalletId: number | null }> => {
    try {
      const response = await this.repo.PeopleGroup.CreateWallet(
        input.PeopleGroupId,
        input.ProviderId,
      );
      return {
        Success: true,
        Message: "کیف‌پول گروه با موفقیت ایجاد شد.",
        WalletId: response.id,
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "ایجاد کیف‌پول گروه ناموفق بود.",
        WalletId: null,
      };
    }
  };

  Deposit = async (input: {
    PeopleGroupId: number;
    ProviderId: number;
    Amount: number;
  }): Promise<
    PeopleGroupWalletMutationResult & {
      DepositId: number | null;
      WalletId: number | null;
      Amount: number | null;
    }
  > => {
    try {
      const response = await this.repo.PeopleGroup.Deposit(input.PeopleGroupId, {
        providerId: input.ProviderId,
        amount: input.Amount,
      });
      return {
        Success: true,
        Message: "واریز به کیف‌پول با موفقیت انجام شد.",
        DepositId: response.depositId,
        WalletId: response.walletId,
        Amount: response.amount,
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "واریز به کیف‌پول ناموفق بود.",
        DepositId: null,
        WalletId: null,
        Amount: null,
      };
    }
  };

  GetBalance = async (input: {
    PeopleGroupId: number;
    ProviderId: number;
  }) => {
    const response = await this.repo.PeopleGroup.GetWalletBalance(
      input.PeopleGroupId,
      input.ProviderId,
    );
    return {
      PeopleGroupId: response.peopleGroupId,
      ProviderId: response.providerId,
      Balance: response.balance,
    };
  };

  GetDepositHistory = async (input: {
    PeopleGroupId: number;
    ProviderId?: number;
    StartDate?: string;
    EndDate?: string;
    MinAmount?: number;
    MaxAmount?: number;
    Page?: number;
    PageSize?: number;
  }) => {
    const response = await this.repo.PeopleGroup.GetDepositHistory(
      input.PeopleGroupId,
      {
        providerId: input.ProviderId,
        startDate: input.StartDate,
        endDate: input.EndDate,
        minAmount: input.MinAmount,
        maxAmount: input.MaxAmount,
        page: input.Page,
        pageSize: input.PageSize,
      },
    );

    return {
      Deposits: (response.deposits ?? []).map((item) => ({
        Id: item.id,
        WalletId: item.walletId,
        ProviderId: item.providerId,
        ProviderName: item.providerName ?? "",
        Amount: item.amount,
        IsActive: item.isActive,
        CreatedAt: item.createdAt,
      })),
      Page: response.page,
      PageCount: response.pageCount,
      TotalCount: response.totalCount,
    };
  };

  GetWithdrawHistory = async (input: {
    PeopleGroupId: number;
    StartDate?: string;
    EndDate?: string;
    MinAmount?: number;
    MaxAmount?: number;
    PageNumber?: number;
    PageSize?: number;
  }) => {
    const response = await this.repo.PeopleGroup.GetWithdrawHistory(
      input.PeopleGroupId,
      {
        startDate: input.StartDate,
        endDate: input.EndDate,
        minAmount: input.MinAmount,
        maxAmount: input.MaxAmount,
        pageNumber: input.PageNumber,
        pageSize: input.PageSize,
      },
    );

    const pageSize = response.pageSize || input.PageSize || 10;
    const totalCount = response.totalCount ?? 0;
    const pageNumber = response.pageNumber || input.PageNumber || 1;

    return {
      Orders: (response.orders ?? []).map((order) => ({
        OrderId: order.orderId,
        PeopleGroupId: order.peopleGroupId,
        PeopleGroupName: order.peopleGroupName ?? "",
        CreaterUserId: order.createrUserId,
        CreaterUserFullName: order.createrUserFullName ?? "",
        Items: (order.items ?? []).map((item) => ({
          Id: item.id,
          Price: item.price,
          PaidFromWallet: item.paidFromWallet,
          ProductName: item.productName ?? "",
        })),
      })),
      PageNumber: pageNumber,
      PageSize: pageSize,
      TotalCount: totalCount,
      TotalPages: Math.max(Math.ceil(totalCount / pageSize) || 1, 1),
    };
  };

  CreateWalletAllowedProducts = async (input: {
    PeopleGroupId: number;
    ProviderId: number;
    ProductIds: number[];
  }): Promise<
    PeopleGroupWalletMutationResult & {
      WalletId: number | null;
      AddedProductIds: number[];
      AlreadyAllowedProductIds: number[];
    }
  > => {
    try {
      const response = await this.repo.PeopleGroup.CreateWalletAllowedProducts(
        input.PeopleGroupId,
        {
          providerId: input.ProviderId,
          productIds: input.ProductIds,
        },
      );
      return {
        Success: true,
        Message: "کالاهای مجاز کیف‌پول با موفقیت ثبت شد.",
        WalletId: response.walletId,
        AddedProductIds: response.addedProductIds ?? [],
        AlreadyAllowedProductIds: response.alreadyAllowedProductIds ?? [],
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error
            ? error.message
            : "ثبت کالاهای مجاز کیف‌پول ناموفق بود.",
        WalletId: null,
        AddedProductIds: [],
        AlreadyAllowedProductIds: [],
      };
    }
  };
}
