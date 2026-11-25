export interface CreateProductServiceOutputDTO {
  Success: boolean;
  Message: string;
  Id: number | null;
  ProductCode: string | null;
  BarcodeFileId: number | null;
}
