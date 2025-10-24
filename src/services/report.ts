import { apiClient } from './api';

class ReportService {
  async getReports(): Promise<unknown[]> {
    // empty for now
    return [] as unknown[];
  }

  async getReport(id: string): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async createReport(data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async updateReport(id: string, data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async deleteReport(id: string): Promise<void> {
    // empty for now
    return;
  }
}

export const reportService = new ReportService();
export const { getReports, getReport, createReport, updateReport, deleteReport } = reportService;
