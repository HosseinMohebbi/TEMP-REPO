import { IAuthRepository } from "@/Application/Repos/Auth/Interface/IAuthRepository";
import { LoginRequest } from "@/Application/Repos/Auth/Models/Requests/LoginRequest";
import { AuthRefreshResponse } from "@/Application/Repos/Auth/Models/Responses/AuthRefreshResponse";
import { LoginResponse } from "@/Application/Repos/Auth/Models/Responses/LoginResponse";
import { ApiResponse } from "@/Application/Repos/Models/ApiResponse";
import { IHttpMethod } from "@/Application/Interfaces/IHttpMethod";
import { backendUrl } from "@/Infrastructure/Config/backendUrl";

export class AuthRepository implements IAuthRepository {
  constructor(private readonly _http: IHttpMethod) {}

  Login = async (request: LoginRequest): Promise<LoginResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl("/api/Auth/login")}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(request),
      },
    );
    const payload: ApiResponse<LoginResponse> = await response.json();

    if (!response.ok || !payload.data?.accessToken) {
      throw new Error(payload.errors?.[0] ?? "ورود ناموفق بود.");
    }

    return payload.data;
  };

  AuthRefresh = async (): Promise<AuthRefreshResponse> => {
    const response = await this._http.Fetch(
      `${backendUrl("/api/Auth/authrefresh")}`,
      {
        method: "POST",
      },
    );
    const text = await response.text();
    const parsed: unknown = text ? JSON.parse(text) : null;
    const accessToken = readAccessToken(parsed);

    if (!response.ok || !accessToken) {
      throw new Error(readFirstError(parsed) ?? "تمدید نشست ناموفق بود.");
    }

    return { accessToken };
  };
}

function readAccessToken(value: unknown): string | null {
  if (!isRecord(value)) {
    return null;
  }

  if (!isRecord(value.data)) {
    return null;
  }

  if (!isNonEmptyString(value.data.accessToken)) {
    return null;
  }

  return value.data.accessToken.trim();
}

function readFirstError(value: unknown): string | null {
  if (!isRecord(value) || !Array.isArray(value.errors)) {
    return null;
  }

  const first = value.errors[0];
  return isNonEmptyString(first) ? first : null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object";
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}
