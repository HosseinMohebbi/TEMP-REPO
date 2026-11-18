export type GetProductCategoryServiceOutputDTO = {
  Id: number;
  Name: string;
  SubCategory: {
    Id: number;
    Name: string;
  } | null;
};

export type GetProductNamedItemServiceOutputDTO = {
  Id: number;
  Name: string;
};

export type GetProductPeopleGroupServiceOutputDTO = {
  Id: number;
  Name: string;
  Cost: number;
};

export type GetProductImageServiceOutputDTO = {
  Id: number;
  FileId: number;
  IsMain: boolean;
};

export type GetProductServiceOutputDTO = {
  ProductName: string;
  ProductDescription: string;
  BarcodeFileId: number | null;
  Categories: GetProductCategoryServiceOutputDTO[];
  Sizes: GetProductNamedItemServiceOutputDTO[];
  Colors: GetProductNamedItemServiceOutputDTO[];
  Material: GetProductNamedItemServiceOutputDTO | null;
  PeopleGroups: GetProductPeopleGroupServiceOutputDTO[];
  Images: GetProductImageServiceOutputDTO[];
};
