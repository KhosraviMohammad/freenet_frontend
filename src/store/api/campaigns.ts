import { createApi } from '@reduxjs/toolkit/query/react';
import { 
  GetCampaignsRequest, 
  GetCampaignsResponse, 
  Campaign, 
  CreateCampaignRequest, 
  UpdateCampaignRequest,
  UpdateCampaignStatusRequest,
  CampaignGroup,
  CreateCampaignGroupRequest,
  UpdateCampaignGroupRequest,
} from '@/interfaces/campaign';
import { baseQueryWithReauth } from './baseApi';

export const campaignsApi = createApi({
  reducerPath: 'campaignsApi',
  baseQuery: baseQueryWithReauth(process.env.NEXT_PUBLIC_MISSION_SERVICE_BASE_URL),
  tagTypes: ['Campaigns', 'CampaignGroups'],
  endpoints: (builder) => ({
    getCampaigns: builder.query<GetCampaignsResponse, GetCampaignsRequest | void>({
      query: (params) => {
        const queryParams = new URLSearchParams();
        
        if (params) {
          for (const [key, value] of Object.entries(params)) {
            if (value !== undefined && value !== null) {
              if (Array.isArray(value)) {
                value.forEach(v => queryParams.append(key, String(v)));
              } else {
                queryParams.append(key, String(value));
              }
            }
          }
        }
        
        const queryString = queryParams.toString();
        const url = queryString ? `campaigns/campaign?${queryString}` : `campaigns/campaign`;
        
        return { url };
      },
      providesTags: ['Campaigns'],
    }),
    getCampaign: builder.query<Campaign, string>({
      query: (id) => `campaigns/campaign/${id}`,
      providesTags: (result, error, id) => [{ type: 'Campaigns', id }],
    }),
    createCampaign: builder.mutation<Campaign, CreateCampaignRequest>({
      query: (data) => ({
        url: 'campaigns/campaign',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Campaigns'],
    }),
    updateCampaign: builder.mutation<Campaign, { id: string; data: UpdateCampaignRequest }>({
      query: ({ id, data }) => ({
        url: `campaigns/campaign/${id}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['Campaigns'],
    }),
    deleteCampaign: builder.mutation<void, string>({
      query: (id) => ({
        url: `campaigns/campaign/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Campaigns'],
    }),
    updateCampaignStatus: builder.mutation<Campaign, { id: string; data: UpdateCampaignStatusRequest }>({
      query: ({ id, data }) => ({
        url: `campaigns/campaign/${id}/status`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['Campaigns'],
    }),
    getCampaignGroups: builder.query<CampaignGroup[], void>({
      query: () => 'campaigns/groups',
      providesTags: ['CampaignGroups'],
    }),
    getCampaignGroup: builder.query<CampaignGroup, string>({
      query: (id) => `campaigns/groups/${id}`,
      providesTags: (result, error, id) => [{ type: 'CampaignGroups', id }],
    }),
    createCampaignGroup: builder.mutation<CampaignGroup, CreateCampaignGroupRequest>({
      query: (data) => ({
        url: 'campaigns/groups',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['CampaignGroups', 'Campaigns'],
    }),
    updateCampaignGroup: builder.mutation<CampaignGroup, { id: string; data: UpdateCampaignGroupRequest }>({
      query: ({ id, data }) => ({
        url: `campaigns/groups/${id}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['CampaignGroups', 'Campaigns'],
    }),
    deleteCampaignGroup: builder.mutation<void, string>({
      query: (id) => ({
        url: `campaigns/groups/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['CampaignGroups', 'Campaigns'],
    }),
    calcCampaignPrice: builder.query<{
      campaignId: string;
      totalPrice: number;
      campaignDays: number;
      missionPrices: Array<{
        missionId: string;
        campaignConfigPrice: number;
        campaignPrice: number;
        existingBudget: number;
        totalPrice: number;
      }>;
    }, string>({
      query: (campaignId) => `payment/campaign/${campaignId}/calc-price`,
    }),
    createPayment: builder.mutation<{ message: string }, {
      campaignId: string;
      amount: number;
      missionSnapshots?: Array<{
        missionId?: string;
        view?: number;
      }>;
    }>({
      query: (data) => ({
        url: 'payment',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Campaigns'],
    }),
  }),
});

export const {
  useGetCampaignsQuery,
  useGetCampaignQuery,
  useCreateCampaignMutation,
  useUpdateCampaignMutation,
  useDeleteCampaignMutation,
  useUpdateCampaignStatusMutation,
  useGetCampaignGroupsQuery,
  useGetCampaignGroupQuery,
  useCreateCampaignGroupMutation,
  useUpdateCampaignGroupMutation,
  useDeleteCampaignGroupMutation,
  useCalcCampaignPriceQuery,
  useCreatePaymentMutation,
} = campaignsApi;

