/** Mirrors Beresan.API.Models.Product.Response.GetProductInventoryResponse */
export interface GetProductInventoryVariantResponse {
  id: number;
  colorName: string;
  sizeName: string;
  quantity: number;
}

export interface GetProductInventoryResponse {
  productName: string;
  categoryName: string;
  subCategoryName: string;
  categoryTypeName: string;
  productCode: string;
  productSizeUnit: string;
  materialName?: string;
  sizes: string[];
  variants?: GetProductInventoryVariantResponse[];
  /** Backend property name is AudienceTypeNAme */
  audienceTypeNAme: string;
  brandName: string;
  costCategoryGroupName: string;
  description: string;
  detail: string;
  barcodeFileId: number;
  count: number;
}
