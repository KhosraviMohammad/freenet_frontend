import { createApi } from '@reduxjs/toolkit/query/react';
import { MyFile } from '@/interfaces/file';
import { baseQueryWithReauth } from './baseApi';

interface MyFilesResponse {
  totalFiles: number;
  files: MyFile[];
}


export const mediaApi = createApi({
  reducerPath: 'mediaApi',
  baseQuery: baseQueryWithReauth(process.env.NEXT_PUBLIC_MEDIA_SERVICE_BASE_URL),
  tagTypes: ['Files'],
  endpoints: (builder) => ({
    getMyFiles: builder.query<MyFilesResponse, void>({
      query: () => ({
        url: 'files/my-files',
        method: 'GET',
      }),
      providesTags: ['Files'],
    }),
    getPresignedUrl: builder.query<{ presignedUrl: string }, { fileName: string }>({
      query: ({ fileName }) => ({
        url: 'files/presigned',
        method: 'GET',
        params: { fileName },
      }),
    }),
  }),
});

export const { useGetMyFilesQuery, useLazyGetPresignedUrlQuery } = mediaApi;

