import { createApi } from '@reduxjs/toolkit/query/react';
import { Form, GetFormsRequest } from '@/interfaces/form';
import { baseQueryWithReauth } from './baseApi';

export const formBuilderApi = createApi({
  reducerPath: 'formBuilderApi',
  baseQuery: baseQueryWithReauth(process.env.NEXT_PUBLIC_FORM_BUILDER_SERVICE_BASE_URL),
  tagTypes: ['Forms'],
  endpoints: (builder) => ({
    getForms: builder.query<Form[], GetFormsRequest | void>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        
        if (params) {
          Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
              queryParams.append(key, String(value));
            }
          });
        }

        const queryString = queryParams.toString();
        const url = queryString 
          ? `creator/forms?${queryString}` 
          : 'creator/forms';
        
        return { url };
      },
      providesTags: ['Forms'],
    }),
    getFormDetail: builder.query<Form, string>({
      query: (id) => ({
        url: `creator/forms/${id}`,
        method: 'GET',
      }),
      providesTags: (result, error, id) => [{ type: 'Forms', id }],
    }),
  }),
});

export const { useGetFormsQuery, useGetFormDetailQuery } = formBuilderApi;

