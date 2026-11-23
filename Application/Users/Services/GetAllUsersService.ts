import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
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

    const pageSize = response.pageSize ?? input.PageSize ?? 10;
    const totalCount = response.totalCount ?? 0;
    const computedTotalPages = Math.max(
      1,
      Math.ceil(totalCount / Math.max(pageSize, 1)),
    );
    const totalPages = Math.max(
      response.totalPages ?? response.pageCount ?? computedTotalPages,
      1,
    );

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
      Page: response.page ?? input.Page ?? 1,
      TotalPages: totalPages,
      TotalCount: totalCount,
      PageSize: pageSize,
    };
  };
}
