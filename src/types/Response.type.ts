export interface ApiResponse<T = void> {
  message: string;
  data: T;
}

export interface PaginatedResponse<T> extends ApiResponse<T> {
  pagination: {
    total: number;
    page: number;
    totalPages: number;
    limit: number;
  };
}

export interface WsResponse<T = void> {
  message: string;
  data: T;
}
