import { apiClient } from './api';
import { ProviderRegistrationRequest, ProviderRegistrationResponse, AdminProviderFilters, AdminProvidersResponse, UpdateProviderVerificationRequest, UpdateProviderVerificationResponse } from '@/interfaces';

const prefix = '/api/user-management';

class ProviderService {
  async registerProvider(data: ProviderRegistrationRequest): Promise<ProviderRegistrationResponse> {
    return apiClient.post<ProviderRegistrationResponse>(`${prefix}/providers/register`, data);
  }

  async getMyProfile(): Promise<ProviderRegistrationResponse> {
    return apiClient.get<ProviderRegistrationResponse>(`${prefix}/providers/me`);
  }

  // Admin methods
  async getAdminProviders(filters?: AdminProviderFilters): Promise<AdminProvidersResponse> {
    const queryParams = new URLSearchParams();
    if (filters?.search) queryParams.append('search', filters.search);
    if (filters?.mobile) queryParams.append('mobile', filters.mobile);
    if (filters?.verification_status) queryParams.append('verification_status', filters.verification_status);
    if (filters?.page) queryParams.append('page', filters.page.toString());
    if (filters?.limit) queryParams.append('limit', filters.limit.toString());
    
    const queryString = queryParams.toString();
    const endpoint = queryString ? `${prefix}/admin/providers?${queryString}` : `${prefix}/admin/providers`;
    return apiClient.get<AdminProvidersResponse>(endpoint);
  }

  async updateProviderVerification(id: string, data: UpdateProviderVerificationRequest): Promise<UpdateProviderVerificationResponse> {
    return apiClient.patch<UpdateProviderVerificationResponse>(`${prefix}/admin/providers/${id}/verification`, data);
  }

  async getProviders(): Promise<ProviderRegistrationResponse[]> {
    return apiClient.get<ProviderRegistrationResponse[]>(`${prefix}/providers`);
  }

  async getProvider(id: string): Promise<ProviderRegistrationResponse> {
    return apiClient.get<ProviderRegistrationResponse>(`${prefix}/providers/${id}`);
  }

  async updateProvider(id: string, data: Partial<ProviderRegistrationRequest>): Promise<ProviderRegistrationResponse> {
    return apiClient.put<ProviderRegistrationResponse>(`${prefix}/providers/${id}`, data);
  }

  async deleteProvider(id: string): Promise<void> {
    return apiClient.delete<void>(`${prefix}/providers/${id}`);
  }
}

// Export singleton instance
export const providerService = new ProviderService();

// Export individual methods for convenience
export const { registerProvider, getMyProfile, getAdminProviders, updateProviderVerification, getProviders, getProvider, updateProvider, deleteProvider } = providerService;
