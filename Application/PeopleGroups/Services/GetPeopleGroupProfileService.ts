import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetPeopleGroupProfileServiceOutputDTO } from "../DTOs/Output/GetPeopleGroupProfileServiceOutputDTO";
import type { IGetPeopleGroupProfileService } from "../Interfaces/IGetPeopleGroupProfileService";

export class GetPeopleGroupProfileService
  implements IGetPeopleGroupProfileService
{
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Get = async (): Promise<GetPeopleGroupProfileServiceOutputDTO> => {
    const response = await this.repo.PeopleGroup.GetProfile();

    return {
      PeopleGroupId: response.peopleGroupId,
      PeopleGroupName: response.peopleGroupName ?? "",
      ManagerName: response.managerName ?? "",
      ManagerNationalId: response.managerNationalId ?? "",
      ManagerPhoneNumber: response.managerPhoneNumber ?? "",
      City: response.city ?? "",
      Province: response.province ?? "",
    };
  };
}
