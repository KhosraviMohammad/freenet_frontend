class ReportService {
  async getReports(): Promise<unknown[]> {
    // empty for now
    return [] as unknown[];
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async getReport(_id: string): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async createReport(_data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async updateReport(_id: string, _data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async deleteReport(_id: string): Promise<void> {
    // empty for now
    return;
  }
}

export const reportService = new ReportService();
export const { getReports, getReport, createReport, updateReport, deleteReport } = reportService;
