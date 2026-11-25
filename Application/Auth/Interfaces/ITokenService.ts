import type { GetAccessTokenCookieOptionsServiceInputDTO } from "../DTOs/Input/GetAccessTokenCookieOptionsServiceInputDTO";
import type { JwtTokenServiceInputDTO } from "../DTOs/Input/JwtTokenServiceInputDTO";
import type { AccessTokenCookieOptionsServiceOutputDTO } from "../DTOs/Output/AccessTokenCookieOptionsServiceOutputDTO";
import type { RefreshAccessTokenServiceOutputDTO } from "../DTOs/Output/RefreshAccessTokenServiceOutputDTO";
import type { ResolvePostLoginPathServiceOutputDTO } from "../DTOs/Output/ResolvePostLoginPathServiceOutputDTO";

export interface ITokenService {
  GetAccessTokenCookieOptions: (
    input?: GetAccessTokenCookieOptionsServiceInputDTO,
  ) => AccessTokenCookieOptionsServiceOutputDTO;
  GetClearAccessTokenCookieOptions: () => AccessTokenCookieOptionsServiceOutputDTO;
  RefreshAccessToken: (
    input: JwtTokenServiceInputDTO,
  ) => Promise<RefreshAccessTokenServiceOutputDTO>;
  SaveAccessTokenSession: (input: JwtTokenServiceInputDTO) => Promise<void>;
  ResolvePostLoginPath: (
    input: JwtTokenServiceInputDTO,
  ) => ResolvePostLoginPathServiceOutputDTO;
}
