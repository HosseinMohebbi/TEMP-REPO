import type { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import type { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import type { GetUserServiceOutputDTO } from "../DTOs/Output/GetUserServiceOutputDTO";
import type { IGetUserService } from "../Interfaces/IGetUserService";

export class GetUserService implements IGetUserService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  GetById = async (id: number): Promise<GetUserServiceOutputDTO> => {
    const response = await this.repo.User.GetById(id);

    return {
      UserName: response.userName,
      FirstName: response.firstName,
      LastName: response.lastName,
      PhoneNumber: response.phoneNumber,
      NationalId: response.nationalId,
    };
  };
}
