/** Mirrors Beresan.API.Models.Product.Response.GetProductInventoryResponse */
export interface GetProductInventoryResponse {
  productName: string;
  categoryName: string;
  subCategoryName: string;
  categoryTypeName: string;
  productCode: string;
  productSizeUnit: string;
  sizes: string[];
  /** Backend property name is AudienceTypeNAme */
  audienceTypeNAme: string;
  brandName: string;
  costCategoryGroupName: string;
  description: string;
  detail: string;
  barcodeFileId: number;
  count: number;
}
