"use server";

import { LoginServiceInputDTO } from "@/Application/Auth/DTOs/Input/LoginServiceInputDTO";
import { LoginServiceOutputDTO } from "@/Application/Auth/DTOs/Output/LoginServiceOutputDTO";
import { LoginService } from "@/Application/Auth/Services/LoginService";
import { JwtService } from "@/Application/Auth/Services/JwtService";
import { ACCESS_TOKEN_COOKIE } from "@/Application/Auth/Services/RoleRoutesService";
import { HttpServer } from "@/Infrastructure/Services/HttpServer";
import { setCookieAction } from "@/app/Actions/SetCookieAction";

export async function loginAction(
  input: LoginServiceInputDTO,
): Promise<LoginServiceOutputDTO> {
  const result = await new LoginService(new HttpServer()).Login(input);

  if (result.Success && result.data?.accessToken) {
    const { MaxAgeSeconds } = new JwtService().GetTokenMaxAgeSeconds({
      Token: result.data.accessToken,
      NowMs: Date.now(),
    });
    await setCookieAction(ACCESS_TOKEN_COOKIE, result.data.accessToken, {
      maxAge: MaxAgeSeconds ?? undefined,
    });
  }

  return result;
}
