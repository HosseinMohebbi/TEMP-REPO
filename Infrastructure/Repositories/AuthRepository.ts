import { IAuthRepository } from "@/Application/Repos/Auth/Interface/IAuthRepository";
import { LoginRequest } from "@/Application/Repos/Auth/Models/Requests/LoginRequest";
import { AuthRefreshResponse } from "@/Application/Repos/Auth/Models/Responses/AuthRefreshResponse";
import { LoginResponse } from "@/Application/Repos/Auth/Models/Responses/LoginResponse";
import { ApiResponse } from "@/Application/Repos/Models/ApiResponse";
import { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";

export class AuthRepository implements IAuthRepository {
  constructor(private readonly _http: IHttpMethod) {}

  Login = async (request: LoginRequest): Promise<LoginResponse> => {
    const response = await this._http.Fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/Auth/login`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(request),
      },
    );
    const payload: ApiResponse<LoginResponse> = await response.json();
    return payload.data;
  };

  AuthRefresh = async (): Promise<AuthRefreshResponse> => {
    const response = await this._http.Fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/Auth/authrefresh`,
      {
        method: "POST",
      },
    );
    const payload: ApiResponse<AuthRefreshResponse> = await response.json();
    return payload.data;
  };
}
