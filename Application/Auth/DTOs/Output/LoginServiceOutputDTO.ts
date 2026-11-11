export interface LoginServiceOutputDTO {
  Success: boolean;
  Message: string;
  Data: {
    accessToken: string;
  } | null;
}
