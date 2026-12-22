import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetAllOrdersInputDTO } from "../DTOs/Inputs/GetAllOrdersInputDTO";
import type { GetAllOrdersOutputDTO } from "../DTOs/Outputs/GetAllOrdersOutputDTO";
import type { IGetAllOrdersService } from "../Interfaces/IGetAllOrdersService";

export class GetAllOrdersService implements IGetAllOrdersService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetAll = async (
    input: GetAllOrdersInputDTO = {},
  ): Promise<GetAllOrdersOutputDTO> => {
    const pageSize = input.PageSize ?? 10;
    const response = await this.repo.Order.GetAll({
      status: input.Status,
      fromDate: input.FromDate,
      toDate: input.ToDate,
      searchQuery: input.SearchQuery,
      page: input.Page ?? 1,
      pageCount: pageSize,
    });

    return {
      Items: (response.orders ?? []).map((item) => {
        const raw = item as typeof item & Record<string, unknown>;

        return {
          Id: Number(raw.id ?? raw.Id ?? 0),
          CreatedAt: String(raw.createdAt ?? raw.CreatedAt ?? ""),
          ItemCount: Number(raw.itemCount ?? raw.ItemCount ?? 0),
          ProductCount: Number(raw.productCount ?? raw.ProductCount ?? 0),
          TotalCost: Number(raw.totalCost ?? raw.TotalCost ?? 0),
          TotalServiceCost: Number(
            raw.totalServiceCost ?? raw.TotalServiceCost ?? 0,
          ),
          WalletPaidAmount: Number(
            raw.walletPaidAmount ?? raw.WalletPaidAmount ?? 0,
          ),
          BankPaidAmount: Number(raw.bankPaidAmount ?? raw.BankPaidAmount ?? 0),
          Status: Number(raw.status ?? raw.Status ?? 0) as typeof item.status,
          UserName: String(raw.userName ?? raw.UserName ?? ""),
          PeopleGroupId: Number(raw.peopleGroupId ?? raw.PeopleGroupId ?? 0),
          PeopleGroupName: String(
            raw.peopleGroupName ?? raw.PeopleGroupName ?? "",
          ),
          PostCode: String(raw.postCode ?? raw.PostCode ?? ""),
        };
      }),
      Page: response.page || 1,
      TotalPages: Math.max(response.pageCount || 1, 1),
      TotalCount: response.totalCount ?? 0,
      PageSize: pageSize,
    };
  };
}
