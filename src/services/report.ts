class ReportService {
  async getReports(): Promise<unknown[]> {
    // empty for now
    return [] as unknown[];
  }

  async getReport(_id: string): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async createReport(_data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async updateReport(_id: string, _data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async deleteReport(_id: string): Promise<void> {
    // empty for now
    return;
  }
}

export const reportService = new ReportService();
export const { getReports, getReport, createReport, updateReport, deleteReport } = reportService;
