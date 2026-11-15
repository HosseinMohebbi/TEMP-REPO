export interface UploadImageServiceOutputDTO {
  Success: boolean;
  Message: string;
  data: {
    Id: number;
    Name: string;
    Path: string;
    Extension: string;
    ContentType: string;
    FileSize: number | null;
  } | null;
}
