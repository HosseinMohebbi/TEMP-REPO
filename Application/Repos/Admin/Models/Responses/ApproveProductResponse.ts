import { ProductStatus } from "@/Application/Domain/Enums/ProductStatus";

export interface ApproveProductResponse {
  id: number;
  newStatus: ProductStatus;
}
