export interface LoginResponseData {
  accessToken: string;
}

export interface LoginResponse {
  statusCode: number;
  data: LoginResponseData | null;
  errors: string[] | null;
}
