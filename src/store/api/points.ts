import { createApi } from '@reduxjs/toolkit/query/react';
import { GetPointsRequest, GetPointsResponse, Point } from '@/interfaces/point';
import { baseQueryWithReauth } from './baseApi';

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
  }),
});

export const { useGetPointsQuery } = pointsApi;

