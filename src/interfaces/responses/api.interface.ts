export type ApiResponse<T> = {
  statusCode: number;
  message: string;
  result?: T;
};
export interface ErrorResponse {
  statusCode?: number;
  message?: string;
  data?: any;
}
