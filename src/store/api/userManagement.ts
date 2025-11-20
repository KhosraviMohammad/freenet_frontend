import { createApi } from '@reduxjs/toolkit/query/react';
import { Group } from '@/interfaces/group';
import { AdminUser } from '@/interfaces/user';
import { baseQueryWithReauth } from './baseApi';

export const userManagementApi = createApi({
  reducerPath: 'userManagementApi',
  baseQuery: baseQueryWithReauth(process.env.NEXT_PUBLIC_USER_MANAGEMENT_SERVICE_BASE_URL),
  tagTypes: ['Groups', 'AdminUsers'],
  endpoints: (builder) => ({
    getGroups: builder.query<Group[], void>({
      query: () => ({
        url: 'admin/groups',
        method: 'GET',
      }),
      providesTags: ['Groups'],
    }),
    getAdminUsers: builder.query<AdminUser[], void>({
      query: () => ({
        url: 'admin/users',
        method: 'GET',
      }),
      providesTags: ['AdminUsers'],
    }),
  }),
});

export const { useGetGroupsQuery, useGetAdminUsersQuery } = userManagementApi;

