export type CreateProductFormDataValue =
  | string
  | number
  | Record<string, string | number>;

export type CreateProductFormData = Record<string, CreateProductFormDataValue>;

export interface CreateProductServiceInputDTO {
  FormData: CreateProductFormData;
}
