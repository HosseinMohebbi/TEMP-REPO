export interface GetProductInventoryVariantServiceOutputDTO {
  Id: number;
  ColorName: string;
  SizeName: string;
  Quantity: number;
}

export interface GetProductInventoryServiceOutputDTO {
  ProductName: string;
  CategoryName: string;
  SubCategoryName: string;
  CategoryTypeName: string;
  ProductCode: string;
  ProductSizeUnit: string;
  MaterialName: string;
  Sizes: string[];
  Variants: GetProductInventoryVariantServiceOutputDTO[];
  AudienceTypeName: string;
  BrandName: string;
  CostCategoryGroupName: string;
  Description: string;
  Detail: string;
  BarcodeFileId: number | null;
  Count: number;
}
