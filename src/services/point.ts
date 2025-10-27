class PointService {
  async getPoints(): Promise<unknown[]> {
    // empty for now
    return [] as unknown[];
  }

  async getPoint(_id: string): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async createPoint(_data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async updatePoint(_id: string, _data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  async deletePoint(_id: string): Promise<void> {
    // empty for now
    return;
  }
}

export const pointService = new PointService();
export const { getPoints, getPoint, createPoint, updatePoint, deletePoint } = pointService;
