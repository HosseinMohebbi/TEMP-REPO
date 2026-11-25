export interface GetProductAllColorsAndSizesSizeServiceOutputDTO {
  Id: number;
  Name: string;
  Count: number;
}

export interface GetProductAllColorsAndSizesColorServiceOutputDTO {
  Id: number;
  Name: string;
  Count: number;
  Sizes: GetProductAllColorsAndSizesSizeServiceOutputDTO[];
}

export interface GetProductAllColorsAndSizesServiceOutputDTO {
  ProductId: number;
  Colors: GetProductAllColorsAndSizesColorServiceOutputDTO[];
}
