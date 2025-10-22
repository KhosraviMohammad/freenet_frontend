import { apiClient } from './api';

class ProcessService {
  async getProcesses(): Promise<unknown[]> {
    return apiClient.get<unknown[]>('/api/process');
  }

  async getProcess(id: string): Promise<unknown> {
    return apiClient.get<unknown>(`/api/process/${id}`);
  }

  async createProcess(data: unknown): Promise<unknown> {
    return apiClient.post<unknown>('/api/process', data);
  }

  async updateProcess(id: string, data: unknown): Promise<unknown> {
    return apiClient.put<unknown>(`/api/process/${id}`, data);
  }

  async deleteProcess(id: string): Promise<void> {
    return apiClient.delete<void>(`/api/process/${id}`);
  }
}

export const processService = new ProcessService();
export const { getProcesses, getProcess, createProcess, updateProcess, deleteProcess } = processService;
