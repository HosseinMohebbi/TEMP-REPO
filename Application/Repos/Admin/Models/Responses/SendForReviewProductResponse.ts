import { ProductStatus } from "@/Application/Domain/Enums/ProductStatus";

export interface SendForReviewProductResponse {
  id: number;
  newStatus: ProductStatus;
}
