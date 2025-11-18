import { createApi } from '@reduxjs/toolkit/query/react';
import { PointType, GetPointTypesRequest, GetPointTypesResponse } from '@/interfaces/point';
import { baseQueryWithReauth } from './baseApi';

export interface CreatePointTypeRequest {
  title: string;
  isActive?: boolean;
}

export interface UpdatePointTypeRequest {
  title?: string;
  isActive?: boolean;
}

export const pointTypesApi = createApi({
  reducerPath: 'pointTypesApi',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['PointTypes'],
  endpoints: (builder) => ({
    getPointTypes: builder.query<GetPointTypesResponse, GetPointTypesRequest | void>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        
        if (params) {
          for (const [key, value] of Object.entries(params)) {
            if (value !== undefined && value !== null) {
              queryParams.append(key, String(value));
            }
          }
        }
        
        const queryString = queryParams.toString();
        const url = queryString ? `/api/point/point-types?${queryString}` : `/api/point/point-types`;
        
        return { url };
      },
      providesTags: ['PointTypes'],
    }),
    createPointType: builder.mutation<PointType, CreatePointTypeRequest>({
      query: (data) => ({
        url: '/api/point/point-types',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['PointTypes'],
    }),
    getPointType: builder.query<PointType, string>({
      query: (id) => `/api/point/point-types/${id}`,
      providesTags: (result, error, id) => [{ type: 'PointTypes', id }],
    }),
    updatePointType: builder.mutation<PointType, { id: string; data: UpdatePointTypeRequest }>({
      query: ({ id, data }) => ({
        url: `/api/point/point-types/${id}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['PointTypes'],
    }),
    deletePointType: builder.mutation<void, string>({
      query: (id) => ({
        url: `/api/point/point-types/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['PointTypes'],
    }),
  }),
});

export const {
  useGetPointTypesQuery,
  useGetPointTypeQuery,
  useCreatePointTypeMutation,
  useUpdatePointTypeMutation,
  useDeletePointTypeMutation,
} = pointTypesApi;

