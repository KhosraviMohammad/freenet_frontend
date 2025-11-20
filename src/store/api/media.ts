import { createApi } from '@reduxjs/toolkit/query/react';
import { MyFile } from '@/interfaces/file';
import { baseQueryWithReauth } from './baseApi';

export const mediaApi = createApi({
  reducerPath: 'mediaApi',
  baseQuery: baseQueryWithReauth(process.env.NEXT_PUBLIC_MEDIA_SERVICE_BASE_URL),
  tagTypes: ['Files'],
  endpoints: (builder) => ({
    getMyFiles: builder.query<MyFile[], void>({
      query: () => ({
        url: 'files/my-files',
        method: 'GET',
      }),
      providesTags: ['Files'],
    }),
  }),
});

export const { useGetMyFilesQuery } = mediaApi;

