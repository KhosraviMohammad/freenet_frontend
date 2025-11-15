import { apiClient } from './api';
import { GetFormsRequest, GetFormsResponse, Form } from '@/interfaces/form';

const prefix = '/api/form-builder';

class FormService {
  async getForms(params?: GetFormsRequest): Promise<GetFormsResponse> {
    const queryParams = new URLSearchParams();
    
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          queryParams.append(key, String(value));
        }
      });
    }

    const queryString = queryParams.toString();
    const url = queryString ? `${prefix}/creator/forms?${queryString}` : `${prefix}/creator/forms`;
    
    return apiClient.get<GetFormsResponse>(url);
  }

  async getForm(id: string): Promise<Form> {
    return apiClient.get<Form>(`${prefix}/creator/forms/${id}`);
  }
}

export const formService = new FormService();

