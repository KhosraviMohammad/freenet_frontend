class MediaService {
  async getMediaItems(): Promise<unknown[]> {
    // empty for now
    return [] as unknown[];
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async getMediaItem(_id: string): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async createMediaItem(_data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async updateMediaItem(_id: string, _data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async deleteMediaItem(_id: string): Promise<void> {
    // empty for now
    return;
  }
}

export const mediaService = new MediaService();
export const { getMediaItems, getMediaItem, createMediaItem, updateMediaItem, deleteMediaItem } = mediaService;
