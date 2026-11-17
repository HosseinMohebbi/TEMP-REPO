import type { ProductStatus } from "@/Application/Domain/Enums/ProductStatus";

export interface ApproveProductServiceOutputDTO {
  Success: boolean;
  Message: string;
  NewStatus?: ProductStatus;
}
