import type { IHttp } from "@/Application/Http/Interfaces/IHttp";
import {
  IAuthRepository,
  LoginRequest,
  RegisterRequest,
} from "@/Application/Repos/Interface/IAuthRepository";
import { LoginResponse } from "../../Application/Repos/Models/LoginResponse";
import { RegisterResponse } from "../../Application/Repos/Models/RegisterResponse";

export class AuthRepository implements IAuthRepository {
  private readonly _http: IHttp;

  constructor(http: IHttp) {
    this._http = http;
  }

  Login = async (request: LoginRequest): Promise<LoginResponse> => {
    const response = await this._http.fetch<LoginResponse>({
      url: "/Auth/login",
      method: "POST",
      body: {
        userName: request.username,
        password: request.password,
      },
    });

    return response.data;
  };

  Register = (_request: RegisterRequest): RegisterResponse => {
    return {
      success: false,
      message: "ثبت‌نام عمومی در حال حاضر فعال نیست.",
    };
  };
}
