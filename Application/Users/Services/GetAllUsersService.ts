import type { IHttpMethod } from "@/Application/interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetAllUsersServiceInputDTO } from "../DTOs/Input/GetAllUsersServiceInputDTO";
import type { GetAllUsersServiceOutputDTO } from "../DTOs/Output/GetAllUsersServiceOutputDTO";
import type { IGetAllUsersService } from "../Interfaces/IGetAllUsersService";

export class GetAllUsersService implements IGetAllUsersService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetAll = async (
    input: GetAllUsersServiceInputDTO = {},
  ): Promise<GetAllUsersServiceOutputDTO> => {
    const response = await this.repo.User.GetAll({
      searchQuery: input.SearchQuery,
      isActive: input.IsActive,
      page: input.Page ?? 1,
      pageSize: input.PageSize ?? 10,
    });

    return {
      Items: (response.data ?? []).map((item) => ({
        Id: item.id,
        FirstName: item.firstName ?? item.name ?? "",
        LastName: item.lastName ?? "",
        NationalId: item.nationalId ?? "",
        PhoneNumber: item.phoneNumber ?? "",
        UserName: item.userName ?? "",
        IsActive: item.isActive,
      })),
      Page: response.page,
      TotalPages: Math.max(response.totalPages ?? response.pageCount ?? 1, 1),
      TotalCount: response.totalCount,
      PageSize: response.pageSize ?? input.PageSize ?? 10,
    };
  };
}
