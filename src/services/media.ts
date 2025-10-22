import { apiClient } from './api';

class MediaService {
  async getMediaItems(): Promise<unknown[]> {
    return apiClient.get<unknown[]>('/api/media');
  }

  async getMediaItem(id: string): Promise<unknown> {
    return apiClient.get<unknown>(`/api/media/${id}`);
  }

  async createMediaItem(data: unknown): Promise<unknown> {
    return apiClient.post<unknown>('/api/media', data);
  }

  async updateMediaItem(id: string, data: unknown): Promise<unknown> {
    return apiClient.put<unknown>(`/api/media/${id}`, data);
  }

  async deleteMediaItem(id: string): Promise<void> {
    return apiClient.delete<void>(`/api/media/${id}`);
  }
}

export const mediaService = new MediaService();
export const { getMediaItems, getMediaItem, createMediaItem, updateMediaItem, deleteMediaItem } = mediaService;
