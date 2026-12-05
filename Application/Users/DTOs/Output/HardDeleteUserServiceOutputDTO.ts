export interface HardDeleteUserServiceOutputDTO {
  Success: boolean;
  Message: string;
  TableName: string | null;
  ConstraintName: string | null;
}
