export interface Permission {
  id?: number;
  name: string;
  code: string;
  description: string;
  resource: string;
  action: string;
}

export interface CreatePermissionRequest {
  name: string;
  code: string;
  description: string;
  resource: string;
  action: string;
}

export interface CreatePermissionResponse {
  message: string;
  permission?: Permission;
}
