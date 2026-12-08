/** Aligned with AdminStock Product component prop types */
export interface GetAdminStockProductDetailsServiceOutputDTO {
  productName: string;
  productCode: string;
  barcodeFileId: number | null;
  MainCategory: string;
  Subcategory: string;
  SubCategoryType: string;
  Files: { Id: number }[];
  Items: {
    title: string;
    value: string | string[];
  }[];
  Description: string;
  Details: string;
}
