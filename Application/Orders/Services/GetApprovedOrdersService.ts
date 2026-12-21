import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetApprovedOrdersInputDTO } from "../DTOs/Inputs/GetApprovedOrdersInputDTO";
import type { GetApprovedOrdersOutputDTO } from "../DTOs/Outputs/GetApprovedOrdersOutputDTO";
import type { IGetApprovedOrdersService } from "../Interfaces/IGetApprovedOrdersService";

export class GetApprovedOrdersService implements IGetApprovedOrdersService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetApproved = async (
    input: GetApprovedOrdersInputDTO = {},
  ): Promise<GetApprovedOrdersOutputDTO> => {
    const pageSize = input.PageSize ?? 10;
    const response = await this.repo.Order.GetApprovedOrders({
      peopleGroupId: input.PeopleGroupId,
      phoneQuery: input.PhoneQuery,
      orderCodeQuery: input.OrderCodeQuery,
      page: input.Page ?? 1,
      pageCount: pageSize,
    });

    return {
      Items: (response.orders ?? []).map((item) => ({
        Id: item.id,
        ReceiverName: item.receiverName,
        ReceiverPhoneNumber: item.receiverPhoneNumber,
        CityName: item.cityName,
        ProvinceName: item.provinceName,
        Address: item.address,
        Status: item.status,
      })),
      Page: response.page || 1,
      TotalPages: Math.max(response.pageCount || 1, 1),
      TotalCount: response.totalCount ?? 0,
      PageSize: pageSize,
    };
  };
}
