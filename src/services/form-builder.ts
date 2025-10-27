class FormBuilderService {
  async getForms(): Promise<unknown[]> {
    // empty for now
    return [] as unknown[];
  }

  async getForm(_id: string): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async createForm(_data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async updateForm(_id: string, _data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async deleteForm(_id: string): Promise<void> {
    // empty for now
    return;
  }
}

export const formBuilderService = new FormBuilderService();
export const { getForms, getForm, createForm, updateForm, deleteForm } = formBuilderService;
