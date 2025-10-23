import { apiClient } from './api';
import { ProviderRegistrationRequest, ProviderRegistrationResponse } from '@/interfaces';

class ProviderService {
  async registerProvider(data: ProviderRegistrationRequest): Promise<ProviderRegistrationResponse> {
    return apiClient.post<ProviderRegistrationResponse>('/api/user-management/providers/register', data);
  }

  async getProviders(): Promise<ProviderRegistrationRequest[]> {
    return apiClient.get<ProviderRegistrationRequest[]>('/api/user-management/providers');
  }

  async getProvider(id: string): Promise<ProviderRegistrationRequest> {
    return apiClient.get<ProviderRegistrationRequest>(`/api/user-management/providers/${id}`);
  }

  async updateProvider(id: string, data: Partial<ProviderRegistrationRequest>): Promise<ProviderRegistrationRequest> {
    return apiClient.put<ProviderRegistrationRequest>(`/api/user-management/providers/${id}`, data);
  }

  async deleteProvider(id: string): Promise<void> {
    return apiClient.delete<void>(`/api/user-management/providers/${id}`);
  }
}

// Export singleton instance
export const providerService = new ProviderService();

// Export individual methods for convenience
export const { registerProvider, getProviders, getProvider, updateProvider, deleteProvider } = providerService;
