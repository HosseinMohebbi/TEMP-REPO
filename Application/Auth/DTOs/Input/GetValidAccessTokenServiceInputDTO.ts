export interface GetValidAccessTokenServiceInputDTO {
  Token?: string;
  /** Must be captured after request-time IO (`connection()` / `cookies()`). */
  NowMs: number;
}
