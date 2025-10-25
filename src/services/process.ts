import { apiClient } from './api';

class ProcessService {
  async getProcesses(): Promise<unknown[]> {
    // empty for now
    return [] as unknown[];
  }

  async getProcess(id: string): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async createProcess(data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async updateProcess(id: string, data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async deleteProcess(id: string): Promise<void> {
    // empty for now
    return;
  }
}

export const processService = new ProcessService();
export const { getProcesses, getProcess, createProcess, updateProcess, deleteProcess } = processService;
