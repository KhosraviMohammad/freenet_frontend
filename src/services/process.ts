class ProcessService {
  async getProcesses(): Promise<unknown[]> {
    // empty for now
    return [] as unknown[];
  }

  async getProcess(_id: string): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async createProcess(_data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async updateProcess(_id: string, _data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async deleteProcess(_id: string): Promise<void> {
    // empty for now
    return;
  }
}

export const processService = new ProcessService();
export const { getProcesses, getProcess, createProcess, updateProcess, deleteProcess } = processService;
