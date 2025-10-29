import { apiClient } from './api';

const prefix = '/api/media';

type MediaType = 'image' | 'video' | 'document' | 'audio';

export interface MediaItem {
  id: string;
  fileName: string;
  originalName: string;
  type: MediaType;
  size: number;
  uploadedBy: string;
  uploadedAt: string;
  url: string;
}

class MediaService {
  async getMediaItems(): Promise<MediaItem[]> {
    return apiClient.get<MediaItem[]>(`${prefix}/files`);
  }

  async getMediaItem(id: string): Promise<MediaItem> {
    return apiClient.get<MediaItem>(`${prefix}/files/${id}`);
  }

  async createMediaItem(data: Partial<MediaItem>): Promise<MediaItem> {
    return apiClient.post<MediaItem>(`${prefix}/files`, data);
  }

  async updateMediaItem(id: string, data: Partial<MediaItem>): Promise<MediaItem> {
    return apiClient.put<MediaItem>(`${prefix}/files/${id}`, data);
  }

  async deleteMediaItem(id: string): Promise<void> {
    return apiClient.delete<void>(`${prefix}/files/${id}`);
  }
}

export const mediaService = new MediaService();
export const { getMediaItems, getMediaItem, createMediaItem, updateMediaItem, deleteMediaItem } = mediaService;
