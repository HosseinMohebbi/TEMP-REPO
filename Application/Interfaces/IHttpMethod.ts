export interface IHttpMethod {
  Fetch: (url: string, options?: RequestInit) => Promise<Response>;
}
