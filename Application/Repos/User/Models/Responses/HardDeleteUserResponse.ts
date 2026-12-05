export interface HardDeleteUserResponse {
  status: boolean;
  tableName: string | null;
  constraintName: string | null;
  message: string | null;
}
