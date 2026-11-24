import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetAllPeopleGroupsServiceInputDTO } from "../DTOs/Input/GetAllPeopleGroupsServiceInputDTO";
import type { GetAllPeopleGroupsServiceOutputDTO } from "../DTOs/Output/GetAllPeopleGroupsServiceOutputDTO";
import type { IGetAllPeopleGroupsService } from "../Interfaces/IGetAllPeopleGroupsService";

export class GetAllPeopleGroupsService implements IGetAllPeopleGroupsService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetAll = async (
    input: GetAllPeopleGroupsServiceInputDTO = {},
  ): Promise<GetAllPeopleGroupsServiceOutputDTO> => {
    const pageSize = input.PageSize ?? 10;
    const response = await this.repo.PeopleGroup.GetAll({
      searchQuery: input.SearchQuery,
      isActive: input.IsActive,
      page: input.Page ?? 1,
      pageSize,
    });

    return {
      Items: (response.groupes ?? []).map((item) => ({
        Id: item.id,
        Name: item.name ?? "",
        Code: item.code ?? null,
        ManagerName: item.managerName ?? "",
        ManagerPhoneNumber: item.managerPhoneNumber ?? "",
        ManagerNationalId: item.managerNationalId ?? "",
        Address: item.address ?? "",
        City: item.city ?? "",
        Province: item.province ?? "",
        IsActive: item.isActive,
        IsPublic: item.isPublic ?? false,
        Providers: (item.providers ?? []).map((provider) => ({
          Id: provider.id,
          Name: provider.name ?? "",
          Type: provider.type,
          IsActive: provider.isActive,
        })),
      })),
      Page: response.page,
      TotalPages: Math.max(response.pageCount, 1),
      TotalCount: response.totalCount,
      PageSize: pageSize,
    };
  };
}
