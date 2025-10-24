import { apiClient } from './api';

class FormBuilderService {
  async getForms(): Promise<unknown[]> {
    // empty for now
    return [] as unknown[];
  }

  async getForm(id: string): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async createForm(data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async updateForm(id: string, data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async deleteForm(id: string): Promise<void> {
    // empty for now
    return;
  }
}

export const formBuilderService = new FormBuilderService();
export const { getForms, getForm, createForm, updateForm, deleteForm } = formBuilderService;
