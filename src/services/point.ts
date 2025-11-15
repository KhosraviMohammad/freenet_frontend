import { apiClient } from './api';
import { GetPointsRequest, GetPointsResponse, Point } from '@/interfaces/point';

const prefix = '/api/point';

class PointService {
  async getPoints(params?: GetPointsRequest): Promise<GetPointsResponse> {
    const queryParams = new URLSearchParams();
    
    if (params) {
      for (const [key, value] of Object.entries(params)) {
        if (value !== undefined && value !== null) {
          queryParams.append(key, String(value));
        }
      }
    }

    const queryString = queryParams.toString();
    const url = queryString ? `${prefix}/points?${queryString}` : `${prefix}/points`;
    
    return apiClient.get<GetPointsResponse>(url);
  }

  async getPoint(id: string): Promise<Point> {
    return apiClient.get<Point>(`${prefix}/points/${id}`);
  }

  async createPoint(data: {
    userId: string;
    userName: string;
    points: number;
    reason: string;
    type: 'earned' | 'spent' | 'bonus' | 'penalty';
  }): Promise<Point> {
    return apiClient.post<Point>(`${prefix}/points`, data);
  }

  async updatePoint(id: string, data: {
    userId: string;
    userName: string;
    points: number;
    reason: string;
    type: 'earned' | 'spent' | 'bonus' | 'penalty';
  }): Promise<Point> {
    return apiClient.patch<Point>(`${prefix}/points/${id}`, data);
  }

  async deletePoint(id: string): Promise<void> {
    return apiClient.delete<void>(`${prefix}/points/${id}`);
  }
}

export const pointService = new PointService();
