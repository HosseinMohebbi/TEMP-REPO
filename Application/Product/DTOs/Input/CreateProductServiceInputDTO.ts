export type CreateProductFormDataValue =
  | string
  | number
  | number[]
  | Record<string, string | number | number[]>;

export type CreateProductFormData = Record<string, CreateProductFormDataValue>;

export interface CreateProductServiceInputDTO {
  FormData: CreateProductFormData;
}
