import { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import { LoginServiceInputDTO } from "../DTOs/Input/LoginServiceInputDTO";
import { LoginServiceOutputDTO } from "../DTOs/Output/LoginServiceOutputDTO";
import { ILoginService } from "../Interfaces/ILoginService";

export class LoginService implements ILoginService {
  private readonly repo: IRepository;

  constructor() {
    this.repo = new Repository();
  }

  Login = (input: LoginServiceInputDTO): LoginServiceOutputDTO => {
    const response = this.repo.Auth.Login({
      username: input.Username,
      password: input.Password,
    });

    return {
      Success: response.success,
      Message: response.message,
    };
  };
}
