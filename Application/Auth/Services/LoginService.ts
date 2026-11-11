import type { IHttp } from "@/Application/Http/Interfaces/IHttp";
import { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import { LoginServiceInputDTO } from "../DTOs/Input/LoginServiceInputDTO";
import { LoginServiceOutputDTO } from "../DTOs/Output/LoginServiceOutputDTO";
import { ILoginService } from "../Interfaces/ILoginService";

const LOGIN_SUCCESS_STATUS_CODE = 200;

export class LoginService implements ILoginService {
  private readonly repo: IRepository;

  constructor(http: IHttp) {
    this.repo = new Repository(http);
  }

  Login = async (
    input: LoginServiceInputDTO,
  ): Promise<LoginServiceOutputDTO> => {
    const response = await this.repo.Auth.Login({
      username: input.Username,
      password: input.Password,
    });

    const isSuccess =
      response.statusCode === LOGIN_SUCCESS_STATUS_CODE &&
      Boolean(response.data?.accessToken);

    return {
      Success: isSuccess,
      Message: isSuccess
        ? "ورود با موفقیت انجام شد."
        : (response.errors?.[0] ?? "ورود ناموفق بود."),
      Data: response.data,
    };
  };
}
