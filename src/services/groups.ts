import { apiClient } from './api';
import { Group, CreateGroupRequest, UpdateGroupRequest, GroupMember, AddGroupMembersRequest, AddGroupMembersResponse, RemoveGroupMemberResponse, PublicGroup } from '@/interfaces';

class GroupService {
  // Basic CRUD operations
  async createGroup(data: CreateGroupRequest): Promise<Group> {
    return apiClient.post<Group>('/admin/groups', data);
  }

  async getGroups(): Promise<Group[]> {
    return apiClient.get<Group[]>('/admin/groups');
  }

  async updateGroup(id: number, data: UpdateGroupRequest): Promise<Group> {
    return apiClient.patch<Group>(`/admin/groups/${id}`, data);
  }

  async deleteGroup(id: number): Promise<void> {
    return apiClient.delete<void>(`/admin/groups/${id}`);
  }

  // Group member management
  async getGroupMembers(id: number): Promise<GroupMember[]> {
    return apiClient.get<GroupMember[]>(`/admin/groups/${id}/members`);
  }

  async addGroupMembers(id: number, data: AddGroupMembersRequest): Promise<AddGroupMembersResponse> {
    return apiClient.post<AddGroupMembersResponse>(`/admin/groups/${id}/members`, data);
  }

  async removeGroupMember(groupId: number, userId: string): Promise<RemoveGroupMemberResponse> {
    return apiClient.delete<RemoveGroupMemberResponse>(`/admin/groups/${groupId}/members/${userId}`);
  }

  // Public groups (no authentication required)
  async getPublicGroups(): Promise<PublicGroup[]> {
    return apiClient.get<PublicGroup[]>('/admin/groups/public');
  }
}

// Export singleton instance
export const groupService = new GroupService();

// Export individual methods for convenience
export const { createGroup, getGroups, updateGroup, deleteGroup, getGroupMembers, addGroupMembers, removeGroupMember, getPublicGroups } = groupService;
