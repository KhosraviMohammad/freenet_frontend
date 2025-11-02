import { apiClient } from './api';
import { AuditLogFilter, AuditLogsResponse, KeyValuePair } from '@/interfaces';

const prefix = '/api/user-management/report';

class ReportService {
  async getReports(): Promise<unknown[]> {
    // empty for now
    return [] as unknown[];
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async getReport(_id: string): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async createReport(_data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async updateReport(_id: string, _data: unknown): Promise<unknown> {
    // empty for now
    return {} as unknown;
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async deleteReport(_id: string): Promise<void> {
    // empty for now
    return;
  }

  // Audit Log APIs
  async getAuditLogs(filters?: AuditLogFilter): Promise<AuditLogsResponse> {
    const queryParams = new URLSearchParams();
    
    if (filters?.actionType) queryParams.append('actionType', filters.actionType);
    if (filters?.responseType) queryParams.append('responseType', filters.responseType);
    if (filters?.triggerType) queryParams.append('triggerType', filters.triggerType);
    if (filters?.triggerId) queryParams.append('triggerId', filters.triggerId);
    if (filters?.objectType) queryParams.append('objectType', filters.objectType);
    if (filters?.objectId) queryParams.append('objectId', filters.objectId);
    if (filters?.lastNDays) queryParams.append('lastNDays', filters.lastNDays.toString());
    if (filters?.page) queryParams.append('page', filters.page.toString());
    if (filters?.limit) queryParams.append('limit', filters.limit.toString());
    
    const queryString = queryParams.toString();
    const endpoint = queryString ? `${prefix}/audit-logs?${queryString}` : `${prefix}/audit-logs`;
    return apiClient.get<AuditLogsResponse>(endpoint);
  }

  async getActionTypes(): Promise<KeyValuePair[]> {
    return apiClient.get<KeyValuePair[]>(`${prefix}/action-types`);
  }

  async getObjectTypes(): Promise<KeyValuePair[]> {
    return apiClient.get<KeyValuePair[]>(`${prefix}/object-types`);
  }
}

export const reportService = new ReportService();
export const { getReports, getReport, createReport, updateReport, deleteReport, getAuditLogs, getActionTypes, getObjectTypes } = reportService;
