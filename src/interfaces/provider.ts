export interface ContentProvider {
  id: string;
  company_name: string;
  representative_name: string;
  address: string;
  field_of_activity: string;
  national_id: string;
  files_url: string[];
}

export interface ProviderRegistrationRequest {
  mobile: string;
  name: string;
  family: string;
  password: string;
  company_name: string;
  representative_name: string;
  address: string;
  field_of_activity: string;
  national_id: string;
  files_url: string[];
}

export interface ProviderRegistrationResponse {
  id: string;
  mobile: string;
  name: string;
  family: string;
  status: string;
  role_id: number;
  content_provider: ContentProvider;
  created_at: string;
}

export interface AdminProviderUser {
  id: string;
  name: string;
  family: string;
  mobile: string;
  status: string;
  national_code: string;
}

export interface AdminProvider {
  id: string;
  company_name: string;
  representative_name: string;
  verification_status: 'PENDING' | 'APPROVED' | 'REJECTED';
  verification_message: string;
  created_at: string;
  updated_at: string;
  user: AdminProviderUser;
}

export interface AdminProviderFilters {
  search?: string;
  mobile?: string;
  verification_status?: 'PENDING' | 'APPROVED' | 'REJECTED';
  page?: number;
  limit?: number;
}

export interface AdminProvidersResponse {
  data: AdminProvider[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface UpdateProviderVerificationRequest {
  verification_status: 'PENDING' | 'APPROVED' | 'REJECTED';
  verification_message?: string;
}

export interface UpdateProviderVerificationResponse {
  id: string;
  company_name: string;
  representative_name: string;
  verification_status: string;
  verification_message: string;
  updated_at: string;
}
