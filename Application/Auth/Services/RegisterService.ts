import { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import { RegisterServiceInputDTO } from "../DTOs/Input/RegisterServiceInputDTO";
import { RegisterServiceOutputDTO } from "../DTOs/Output/RegisterServiceOutputDTO";
import { IRegisterService } from "../Interfaces/IRegisterService";

export class RegisterService implements IRegisterService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  // Temporary bridge until CreateUser application service is wired to the UI.
  Register = async (
    _input: RegisterServiceInputDTO,
  ): Promise<RegisterServiceOutputDTO> => {
    void this.repo;
    return {
      Success: false,
      Message: "ثبت‌نام عمومی در حال حاضر فعال نیست.",
    };
  };
}
