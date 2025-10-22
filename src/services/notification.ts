import { apiClient } from './api';

class NotificationService {
  async getNotifications(): Promise<unknown[]> {
    return apiClient.get<unknown[]>('/api/notification');
  }

  async getNotification(id: string): Promise<unknown> {
    return apiClient.get<unknown>(`/api/notification/${id}`);
  }

  async createNotification(data: unknown): Promise<unknown> {
    return apiClient.post<unknown>('/api/notification', data);
  }

  async updateNotification(id: string, data: unknown): Promise<unknown> {
    return apiClient.put<unknown>(`/api/notification/${id}`, data);
  }

  async deleteNotification(id: string): Promise<void> {
    return apiClient.delete<void>(`/api/notification/${id}`);
  }
}

export const notificationService = new NotificationService();
export const { getNotifications, getNotification, createNotification, updateNotification, deleteNotification } = notificationService;
