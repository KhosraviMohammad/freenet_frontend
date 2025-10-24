import { apiClient } from './api';
import { ProviderRegistrationRequest, ProviderRegistrationResponse, ContentProvider, AdminProvider, AdminProviderFilters, UpdateProviderVerificationRequest, UpdateProviderVerificationResponse } from '@/interfaces';

class ProviderService {
  async registerProvider(data: ProviderRegistrationRequest): Promise<ProviderRegistrationResponse> {
    return apiClient.post<ProviderRegistrationResponse>('/providers/register', data);
  }

  async getMyProfile(): Promise<ProviderRegistrationResponse> {
    return apiClient.get<ProviderRegistrationResponse>('/providers/me');
  }

  // Admin methods
  async getAdminProviders(filters?: AdminProviderFilters): Promise<AdminProvider[]> {
    const queryParams = new URLSearchParams();
    if (filters?.search) queryParams.append('search', filters.search);
    if (filters?.mobile) queryParams.append('mobile', filters.mobile);
    if (filters?.verification_status) queryParams.append('verification_status', filters.verification_status);
    
    const queryString = queryParams.toString();
    const endpoint = queryString ? `/admin/providers?${queryString}` : '/admin/providers';
    return apiClient.get<AdminProvider[]>(endpoint);
  }

  async updateProviderVerification(id: string, data: UpdateProviderVerificationRequest): Promise<UpdateProviderVerificationResponse> {
    return apiClient.patch<UpdateProviderVerificationResponse>(`/admin/providers/${id}/verification`, data);
  }

  async getProviders(): Promise<ProviderRegistrationResponse[]> {
    return apiClient.get<ProviderRegistrationResponse[]>('/providers');
  }

  async getProvider(id: string): Promise<ProviderRegistrationResponse> {
    return apiClient.get<ProviderRegistrationResponse>(`/providers/${id}`);
  }

  async updateProvider(id: string, data: Partial<ProviderRegistrationRequest>): Promise<ProviderRegistrationResponse> {
    return apiClient.put<ProviderRegistrationResponse>(`/providers/${id}`, data);
  }

  async deleteProvider(id: string): Promise<void> {
    return apiClient.delete<void>(`/providers/${id}`);
  }
}

// Export singleton instance
export const providerService = new ProviderService();

// Export individual methods for convenience
export const { registerProvider, getMyProfile, getAdminProviders, updateProviderVerification, getProviders, getProvider, updateProvider, deleteProvider } = providerService;
