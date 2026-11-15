export interface UploadFileServiceOutputDTO {
  Id: number;
  Name: string;
  Path: string;
  Extension: string;
  ContentType: string;
  FileSize: number | null;
}
