export interface AccessTokenCookieOptionsServiceOutputDTO {
  httpOnly: true;
  sameSite: "lax";
  path: string;
  secure: boolean;
  maxAge: number;
}
