export interface ProviderRegistrationRequest {
  name: string;
  family: string;
  national_id: string;
  mobile: string;
  password: string;
  company_name: string;
  representative_name: string;
  address: string;
  field_of_activity: string;
  files_url: string[];
}

export interface ProviderRegistrationResponse {
  message: string;
  provider_id?: string;
}
