export interface GetProductInventoryServiceOutputDTO {
  ProductName: string;
  CategoryName: string;
  SubCategoryName: string;
  CategoryTypeName: string;
  ProductCode: string;
  ProductSizeUnit: string;
  Sizes: string[];
  AudienceTypeName: string;
  BrandName: string;
  CostCategoryGroupName: string;
  Description: string;
  Detail: string;
  BarcodeFileId: number | null;
  Count: number;
}
