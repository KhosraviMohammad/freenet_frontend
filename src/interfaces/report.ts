export interface AuditLogFilter {
  actionType?: string;
  responseType?: 'SUCCESS' | 'HANDLED_ERROR' | 'UNHANDLED_ERROR';
  triggerType?: 'USER';
  triggerId?: string;
  objectType?: string;
  objectId?: string;
  lastNDays?: number;
  page?: number;
  limit?: number;
}

export interface AuditLogPagination {
  page: number;
  limit: number;
  total: number;
}

export interface TriggerInfo {
  id: string;
  name?: string;
  family?: string;
  [key: string]: unknown;
}

export interface AuditLogExtra {
  method?: string;
  url?: string;
  agent?: string;
  [key: string]: unknown;
}

export interface AuditLog {
  requestData?: Record<string, unknown>;
  responseData?: Record<string, unknown>;
  objectId?: string;
  objectType?: string;
  actionType: string;
  actionTypeAlies?: string;
  message?: string;
  responseType: 'SUCCESS' | 'HANDLED_ERROR' | 'UNHANDLED_ERROR';
  errorKey?: string;
  extra?: AuditLogExtra;
  triggerId?: string;
  triggerInfo?: TriggerInfo;
  triggerType?: string;
  createdAt: string;
  ip?: string;
  correlationId?: string;
}

export interface AuditLogsResponse {
  pagination: AuditLogPagination;
  items: AuditLog[];
}

export interface KeyValuePair {
  key: string;
  value: string;
}

