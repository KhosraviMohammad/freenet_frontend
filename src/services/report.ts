import { apiClient } from './api';

class ReportService {
  async getReports(): Promise<unknown[]> {
    return apiClient.get<unknown[]>('/api/report');
  }

  async getReport(id: string): Promise<unknown> {
    return apiClient.get<unknown>(`/api/report/${id}`);
  }

  async createReport(data: unknown): Promise<unknown> {
    return apiClient.post<unknown>('/api/report', data);
  }

  async updateReport(id: string, data: unknown): Promise<unknown> {
    return apiClient.put<unknown>(`/api/report/${id}`, data);
  }

  async deleteReport(id: string): Promise<void> {
    return apiClient.delete<void>(`/api/report/${id}`);
  }
}

export const reportService = new ReportService();
export const { getReports, getReport, createReport, updateReport, deleteReport } = reportService;
