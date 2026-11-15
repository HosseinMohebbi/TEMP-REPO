import { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import { LoginServiceInputDTO } from "../DTOs/Input/LoginServiceInputDTO";
import { LoginServiceOutputDTO } from "../DTOs/Output/LoginServiceOutputDTO";
import { ILoginService } from "../Interfaces/ILoginService";

export class LoginService implements ILoginService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Login = async (input: LoginServiceInputDTO): Promise<LoginServiceOutputDTO> => {
    try {
      const response = await this.repo.Auth.Login({
        userName: input.Username,
        password: input.Password,
      });

      if (!response?.accessToken) {
        return {
          Success: false,
          Message: "ورود ناموفق بود.",
          data: null,
        };
      }

      return {
        Success: true,
        Message: "ورود با موفقیت انجام شد.",
        data: {
          accessToken: response.accessToken,
        },
      };
    } catch (error) {
      return {
        Success: false,
        Message:
          error instanceof Error ? error.message : "ورود با خطا مواجه شد.",
        data: null,
      };
    }
  };
}
