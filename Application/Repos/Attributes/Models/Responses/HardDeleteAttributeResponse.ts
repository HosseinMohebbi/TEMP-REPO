export interface HardDeleteAttributeResponse {
  status: boolean;
  tableName: string | null;
  constraintName: string | null;
  message: string | null;
}
