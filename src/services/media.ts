class MediaService {
  async getMediaItems(): Promise<unknown[]> {
    // empty for now
    return [] as unknown[];
  }

  async getMediaItem(_id: string): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async createMediaItem(_data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async updateMediaItem(_id: string, _data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async deleteMediaItem(_id: string): Promise<void> {
    // empty for now
    return;
  }
}

export const mediaService = new MediaService();
export const { getMediaItems, getMediaItem, createMediaItem, updateMediaItem, deleteMediaItem } = mediaService;
