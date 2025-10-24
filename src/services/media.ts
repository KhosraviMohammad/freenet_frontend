import { apiClient } from './api';

class MediaService {
  async getMediaItems(): Promise<unknown[]> {
    // empty for now
    return [] as unknown[];
  }

  async getMediaItem(id: string): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async createMediaItem(data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async updateMediaItem(id: string, data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async deleteMediaItem(id: string): Promise<void> {
    // empty for now
    return;
  }
}

export const mediaService = new MediaService();
export const { getMediaItems, getMediaItem, createMediaItem, updateMediaItem, deleteMediaItem } = mediaService;
