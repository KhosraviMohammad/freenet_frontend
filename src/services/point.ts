import { apiClient } from './api';

class PointService {
  async getPoints(): Promise<unknown[]> {
    // empty for now
    return [] as unknown[];
  }

  async getPoint(id: string): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async createPoint(data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async updatePoint(id: string, data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async deletePoint(id: string): Promise<void> {
    // empty for now
    return;
  }
}

export const pointService = new PointService();
export const { getPoints, getPoint, createPoint, updatePoint, deletePoint } = pointService;
