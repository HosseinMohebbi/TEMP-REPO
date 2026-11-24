import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetProviderUsersServiceOutputDTO } from "../DTOs/Output/GetProviderUsersServiceOutputDTO";

export class GetProviderUsersService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetUsers = async (
    providerId: number,
  ): Promise<GetProviderUsersServiceOutputDTO> => {
    const response = await this.repo.Provider.GetUsers(providerId);

    return {
      Users: (response.users ?? []).map((user) => ({
        Id: user.id,
        Name: user.name,
        UserName: user.userName,
      })),
    };
  };
}
