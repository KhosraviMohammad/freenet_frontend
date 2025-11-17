import { createApi } from '@reduxjs/toolkit/query/react';
import { GetPointsRequest, GetPointsResponse, Point } from '@/interfaces/point';
import { baseQueryWithReauth } from './baseApi';

export interface CreatePointRequest {
  title: string;
  value?: number;
  pointTypeId: string;
  isActive?: boolean;
}

export interface UpdatePointRequest {
  title?: string;
  value?: number;
  pointTypeId?: string;
  isActive?: boolean;
}

export const pointsApi = createApi({
  reducerPath: 'pointsApi',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Points'],
  endpoints: (builder) => ({
    getPoints: builder.query<GetPointsResponse, GetPointsRequest | void>({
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
        const url = queryString ? `/api/point/points?${queryString}` : `/api/point/points`;
        
        return { url };
      },
      providesTags: ['Points'],
    }),
    createPoint: builder.mutation<Point, CreatePointRequest>({
      query: (data) => ({
        url: '/api/point/points',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Points'],
    }),
    getPoint: builder.query<Point, string>({
      query: (id) => `/api/point/points/${id}`,
      providesTags: (result, error, id) => [{ type: 'Points', id }],
    }),
    updatePoint: builder.mutation<Point, { id: string; data: UpdatePointRequest }>({
      query: ({ id, data }) => ({
        url: `/api/point/points/${id}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['Points'],
    }),
    deletePoint: builder.mutation<void, string>({
      query: (id) => ({
        url: `/api/point/points/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Points'],
    }),
  }),
});

export const {
  useGetPointsQuery,
  useGetPointQuery,
  useCreatePointMutation,
  useUpdatePointMutation,
  useDeletePointMutation,
} = pointsApi;

