import type { IHttp } from "@/Application/Http/Interfaces/IHttp";
import { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import { RegisterServiceInputDTO } from "../DTOs/Input/RegisterServiceInputDTO";
import { RegisterServiceOutputDTO } from "../DTOs/Output/RegisterServiceOutputDTO";
import { IRegisterService } from "../Interfaces/IRegisterService";

export class RegisterService implements IRegisterService {
  private readonly repo: IRepository;

  constructor(http: IHttp) {
    this.repo = new Repository(http);
  }

  Register = (input: RegisterServiceInputDTO): RegisterServiceOutputDTO => {
    const response = this.repo.Auth.Register({
      name: input.Name,
      mobile: input.Mobile,
      provinceId: input.ProvinceId,
      activityTypeId: input.ActivityTypeId,
    });

    return {
      Success: response.success,
      Message: response.message,
    };
  };
}
