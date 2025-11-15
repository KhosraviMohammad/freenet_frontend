export interface Form {
  id: string;
  title: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
  // Add other form properties as needed
}

export interface GetFormsRequest {
  page?: number;
  limit?: number;
}

export interface GetFormsResponse {
  data: Form[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

