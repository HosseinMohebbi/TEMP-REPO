export interface GetImageFromNextServiceOutputDTO {
  Success: boolean;
  Message: string;
  data: {
    FileId: number;
    Blob: Blob;
    ContentType: string;
    Url: string;
  } | null;
}
