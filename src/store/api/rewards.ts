import { createApi } from '@reduxjs/toolkit/query/react';
import { GetRewardsRequest, GetRewardsResponse, Reward, CreateRewardRequest, UpdateRewardRequest } from '@/interfaces/reward';
import { baseQueryWithReauth } from './baseApi';

export const rewardsApi = createApi({
  reducerPath: 'rewardsApi',
  baseQuery: baseQueryWithReauth(process.env.NEXT_PUBLIC_REWARD_SERVICE_BASE_URL),
  tagTypes: ['Rewards'],
  endpoints: (builder) => ({
    getRewards: builder.query<GetRewardsResponse, GetRewardsRequest | void>({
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
        const url = queryString ? `rewards?${queryString}` : `rewards`;
        
        return { url };
      },
      providesTags: ['Rewards'],
    }),
    createReward: builder.mutation<{ message: string }, CreateRewardRequest>({
      query: (data) => ({
        url: 'rewards',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Rewards'],
    }),
    getReward: builder.query<Reward, string>({
      query: (id) => `rewards/${id}`,
      providesTags: (result, error, id) => [{ type: 'Rewards', id }],
    }),
    updateReward: builder.mutation<{ message: string }, { id: string; data: UpdateRewardRequest }>({
      query: ({ id, data }) => ({
        url: `rewards/${id}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['Rewards'],
    }),
    deleteReward: builder.mutation<Reward, string>({
      query: (id) => ({
        url: `rewards/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Rewards'],
    }),
  }),
});

export const {
  useGetRewardsQuery,
  useGetRewardQuery,
  useCreateRewardMutation,
  useUpdateRewardMutation,
  useDeleteRewardMutation,
} = rewardsApi;

