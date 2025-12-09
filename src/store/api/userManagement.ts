import { createApi } from '@reduxjs/toolkit/query/react';
import { Group } from '@/interfaces/group';
import { AdminUser } from '@/interfaces/user';
import { AdminProvidersResponse, AdminProviderFilters, AdminProvider } from '@/interfaces/provider';
import { baseQueryWithReauth } from './baseApi';

export const userManagementApi = createApi({
  reducerPath: 'userManagementApi',
  baseQuery: baseQueryWithReauth(process.env.NEXT_PUBLIC_USER_MANAGEMENT_SERVICE_BASE_URL),
  tagTypes: ['Groups', 'AdminUsers', 'Providers'],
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
    getAdminProviders: builder.query<AdminProvidersResponse, AdminProviderFilters | void>({
      query: (params) => {
        const queryParams = new URLSearchParams();

        if (params) {
          for (const [key, value] of Object.entries(params)) {
            if (value !== undefined && value !== null && value !== '') {
              queryParams.append(key, String(value));
            }
          }
        }

        const queryString = queryParams.toString();
        const url = queryString ? `admin/providers?${queryString}` : 'admin/providers';

        return {
          url,
          method: 'GET',
        };
      },
      providesTags: ['Providers'],
    }),
    getAdminProvidersDetail: builder.query<AdminProvider, string>({
      query: (id) => ({
        url: `admin/providers?id=${id}`,
        method: 'GET',
      }),
      transformResponse: (response: AdminProvidersResponse) => {
        return response.data[0];
      },
      providesTags: (result, error, id) => [{ type: 'Providers', id }],
    }),
    getSelfProvidersDetail: builder.query<AdminProvider, void>({
      query: (id) => ({
        url: `providers/me`,
        method: 'GET',
      })
    }),
  }),
});

export const {
  useGetGroupsQuery,
  useGetAdminUsersQuery,
  useGetAdminProvidersQuery,
  useGetAdminProvidersDetailQuery,
  useGetSelfProvidersDetailQuery
} = userManagementApi;

