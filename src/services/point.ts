import { apiClient } from './api';

class PointService {
  async getPoints(): Promise<unknown[]> {
    return apiClient.get<unknown[]>('/api/point');
  }

  async getPoint(id: string): Promise<unknown> {
    return apiClient.get<unknown>(`/api/point/${id}`);
  }

  async createPoint(data: unknown): Promise<unknown> {
    return apiClient.post<unknown>('/api/point', data);
  }

  async updatePoint(id: string, data: unknown): Promise<unknown> {
    return apiClient.put<unknown>(`/api/point/${id}`, data);
  }

  async deletePoint(id: string): Promise<void> {
    return apiClient.delete<void>(`/api/point/${id}`);
  }
}

export const pointService = new PointService();
export const { getPoints, getPoint, createPoint, updatePoint, deletePoint } = pointService;
