export interface GetProductAllColorsAndSizesResponseSizeItem {
  id: number;
  name: string;
  count: number;
}

export interface GetProductAllColorsAndSizesResponseColorItem {
  id: number;
  name: string;
  count: number;
  sizes: GetProductAllColorsAndSizesResponseSizeItem[];
}

export interface GetProductAllColorsAndSizesResponse {
  productId: number;
  colors: GetProductAllColorsAndSizesResponseColorItem[];
}
