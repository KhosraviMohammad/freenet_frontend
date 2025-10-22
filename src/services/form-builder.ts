import { apiClient } from './api';

class FormBuilderService {
  async getForms(): Promise<unknown[]> {
    return apiClient.get<unknown[]>('/api/form-builder');
  }

  async getForm(id: string): Promise<unknown> {
    return apiClient.get<unknown>(`/api/form-builder/${id}`);
  }

  async createForm(data: unknown): Promise<unknown> {
    return apiClient.post<unknown>('/api/form-builder', data);
  }

  async updateForm(id: string, data: unknown): Promise<unknown> {
    return apiClient.put<unknown>(`/api/form-builder/${id}`, data);
  }

  async deleteForm(id: string): Promise<void> {
    return apiClient.delete<void>(`/api/form-builder/${id}`);
  }
}

export const formBuilderService = new FormBuilderService();
export const { getForms, getForm, createForm, updateForm, deleteForm } = formBuilderService;
