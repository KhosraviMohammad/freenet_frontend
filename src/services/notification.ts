import { apiClient } from './api';

class NotificationService {
  async getNotifications(): Promise<unknown[]> {
    // empty for now
    return [] as unknown[];
  }

  async getNotification(id: string): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async createNotification(data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async updateNotification(id: string, data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async deleteNotification(id: string): Promise<void> {
    // empty for now
    return;
  }
}

export const notificationService = new NotificationService();
export const { getNotifications, getNotification, createNotification, updateNotification, deleteNotification } = notificationService;
