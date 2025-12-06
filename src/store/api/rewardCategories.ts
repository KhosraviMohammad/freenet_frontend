import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithReauth } from './baseApi';
import {
    RewardCategory,
    GetRewardCategoriesRequest,
    GetRewardCategoriesResponse,
    CreateRewardCategoryRequest,
    UpdateRewardCategoryRequest,
} from '@/interfaces/reward';

export const rewardCategoriesApi = createApi({
    reducerPath: 'rewardCategoriesApi',
    baseQuery: baseQueryWithReauth(process.env.NEXT_PUBLIC_REWARD_SERVICE_BASE_URL),
    tagTypes: ['RewardCategory'],
    endpoints: (builder) => ({
        getRewardCategories: builder.query<GetRewardCategoriesResponse, GetRewardCategoriesRequest | void>({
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
                const url = queryString ? `reward-categories?${queryString}` : `reward-categories`;

                return { url };
            },
            providesTags: (result) =>
                result
                    ? [
                        ...result.data.map(({ id }) => ({ type: 'RewardCategory' as const, id })),
                        { type: 'RewardCategory', id: 'LIST' },
                    ]
                    : [{ type: 'RewardCategory', id: 'LIST' }],
        }),
        getRewardCategory: builder.query<RewardCategory, string>({
            query: (id) => `reward-categories/${id}`,
            providesTags: (result, error, id) => [{ type: 'RewardCategory', id }],
        }),
        createRewardCategory: builder.mutation<{ message: string }, CreateRewardCategoryRequest>({
            query: (body) => ({
                url: 'reward-categories',
                method: 'POST',
                body,
            }),
            invalidatesTags: [{ type: 'RewardCategory', id: 'LIST' }],
        }),
        updateRewardCategory: builder.mutation<RewardCategory, { id: string; data: UpdateRewardCategoryRequest }>({
            query: ({ id, data }) => ({
                url: `reward-categories/${id}`,
                method: 'PATCH',
                body: data,
            }),
            invalidatesTags: (result, error, { id }) => [
                { type: 'RewardCategory', id },
                { type: 'RewardCategory', id: 'LIST' },
            ],
        }),
        deleteRewardCategory: builder.mutation<void, string>({
            query: (id) => ({
                url: `reward-categories/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: (result, error, id) => [
                { type: 'RewardCategory', id },
                { type: 'RewardCategory', id: 'LIST' },
            ],
        }),
    }),
});

export const {
    useGetRewardCategoriesQuery,
    useGetRewardCategoryQuery,
    useCreateRewardCategoryMutation,
    useUpdateRewardCategoryMutation,
    useDeleteRewardCategoryMutation,
} = rewardCategoriesApi;
