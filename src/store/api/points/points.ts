import { createApi } from '@reduxjs/toolkit/query/react';
import { GetPointsRequest, GetPointsResponse, Point } from '@/interfaces/point';
import { baseQueryWithReauth } from '../baseApi';

export interface CreatePointRequest {
  title: string;
  value: number;
  pointTypeId: string;
  isActive: boolean;
}

export interface UpdatePointRequest {
  title: string;
  value: number;
  pointTypeId: string;
  isActive: boolean;
}

export const pointsApi = createApi({
  reducerPath: 'pointsApi',
  baseQuery: baseQueryWithReauth(process.env.NEXT_PUBLIC_POINT_SERVICE_BASE_URL),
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
        const url = queryString ? `points?${queryString}` : `points`;
        
        return { url };
      },
      providesTags: ['Points'],
    }),
    createPoint: builder.mutation<Point, CreatePointRequest>({
      query: (data) => ({
        url: 'points',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Points'],
    }),
    getPoint: builder.query<Point, string>({
      query: (id) => `points/${id}`,
      providesTags: (result, error, id) => [{ type: 'Points', id }],
    }),
    updatePoint: builder.mutation<Point, { id: string; data: UpdatePointRequest }>({
      query: ({ id, data }) => ({
        url: `points/${id}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['Points'],
    }),
    deletePoint: builder.mutation<void, string>({
      query: (id) => ({
        url: `points/${id}`,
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

