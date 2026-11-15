import { ProductStatus } from "@/Application/Domain/Enums/ProductStatus";

export interface RejectProductResponse {
  id: number;
  newStatus: ProductStatus;
}
