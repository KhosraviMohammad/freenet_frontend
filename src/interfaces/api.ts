export interface ApiResponse<T = unknown> {
  data?: T;
  error?: string;
  message?: string;
  errors?: Record<string, string[]>;
}

export interface ApiError {
  message?: string;
  errors?: Record<string, string[]>;
}
