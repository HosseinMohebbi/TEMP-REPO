export interface LoginServiceOutputDTO {
  Success: boolean;
  Message: string;
  data: {
    accessToken: string;
  } | null;
}
