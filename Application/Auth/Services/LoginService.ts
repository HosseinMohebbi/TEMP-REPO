import { IRepository } from "@/Application/Repos/Interface/IRepositroy";
import { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { Repository } from "@/Infrastructure/Repositories/Repository";
import { setCookie } from "@/app/Actions/SetCookie";
import { ACCESS_TOKEN_COOKIE } from "../Utils/roleRoutes";
import { getTokenMaxAgeSeconds } from "../Utils/jwt";
import { LoginServiceInputDTO } from "../DTOs/Input/LoginServiceInputDTO";
import { LoginServiceOutputDTO } from "../DTOs/Output/LoginServiceOutputDTO";
import { ILoginService } from "../Interfaces/ILoginService";

export class LoginService implements ILoginService {
  private readonly repo: IRepository;

  constructor(http: IHttpMethod) {
    this.repo = new Repository(http);
  }

  Login = async (input: LoginServiceInputDTO): Promise<LoginServiceOutputDTO> => {
    const response = await this.repo.Auth.Login({
      userName: input.Username,
      password: input.Password,
    });

    if (!response.accessToken) {
      return {
        Success: false,
        Message: "ورود ناموفق بود.",
        data: null,
      };
    }

    await setCookie(ACCESS_TOKEN_COOKIE, response.accessToken, {
      maxAge: getTokenMaxAgeSeconds(response.accessToken),
    });

    return {
      Success: true,
      Message: "ورود با موفقیت انجام شد.",
      data: {
        accessToken: response.accessToken,
      },
    };
  };
};
