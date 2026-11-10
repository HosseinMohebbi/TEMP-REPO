import { ApiResponse } from "@/Application/Repos/Models/ApiResponse";
import { IUserRepository } from "@/Application/Repos/User/Interface/IUserRepository";
import { CreateUserRequest } from "@/Application/Repos/User/Models/Requests/CreateUserRequest";
import { CreateUserResponse } from "@/Application/Repos/User/Models/Responses/CreateUserResponse";
import { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";

export class UserRepository implements IUserRepository {
  constructor(private readonly _http: IHttpMethod) {}

  CreateUser = async (
    request: CreateUserRequest,
  ): Promise<CreateUserResponse> => {
    const response = await this._http.Fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/User/createuser`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(request),
      },
    );
    const payload: ApiResponse<CreateUserResponse> = await response.json();
    return payload.data;
  };
}
