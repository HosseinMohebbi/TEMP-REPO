import type { CreateProductFormData } from "./CreateProductServiceInputDTO";

export interface UpdateProductServiceInputDTO {
  Id: number;
  FormData: CreateProductFormData;
}
