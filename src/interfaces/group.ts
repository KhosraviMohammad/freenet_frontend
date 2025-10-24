export interface Group {
  id: number;
  name: string;
  description: string;
  type: 'NORMAL_USER' | 'ADMIN_USER' | 'PROVIDER_USER';
  _count?: {
    users: number;
  };
}

export interface CreateGroupRequest {
  name: string;
  description: string;
  type: 'NORMAL_USER' | 'ADMIN_USER' | 'PROVIDER_USER';
}

export interface UpdateGroupRequest {
  name?: string;
  description?: string;
  type?: 'NORMAL_USER' | 'ADMIN_USER' | 'PROVIDER_USER';
}

export interface GroupMember {
  user: {
    id: string;
    name: string;
    family: string;
    mobile: string;
  };
}

export interface AddGroupMembersRequest {
  user_ids: string[];
}

export interface AddGroupMembersResponse {
  message: string;
}

export interface RemoveGroupMemberResponse {
  message: string;
}

export interface PublicGroup {
  id: number;
  name: string;
  description: string;
}
