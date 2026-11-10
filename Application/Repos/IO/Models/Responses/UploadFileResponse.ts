export interface UploadFileResponse {
  id: number;
  name: string;
  path: string;
  extention: string;
  contentType: string;
  fileSize: number | null;
}
