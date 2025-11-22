import { createApi } from '@reduxjs/toolkit/query/react';
import { 
  GetMissionsRequest, 
  GetMissionsResponse, 
  Mission, 
  CreateMissionRequest, 
  UpdateMissionRequest,
  UpdateMissionStatusRequest,
  MissionConfigsResponse,
  MissionConfigResponse,
  GetMissionConfigResponse,
} from '@/interfaces/mission';
import { baseQueryWithReauth } from './baseApi';

export const missionsApi = createApi({
  reducerPath: 'missionsApi',
  baseQuery: baseQueryWithReauth(process.env.NEXT_PUBLIC_MISSION_SERVICE_BASE_URL),
  tagTypes: ['Missions', 'MissionConfigs'],
  endpoints: (builder) => ({
    getMissions: builder.query<GetMissionsResponse, GetMissionsRequest | void>({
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
        const url = queryString ? `missions?${queryString}` : `missions`;
        
        return { url };
      },
      providesTags: ['Missions'],
    }),
    getMission: builder.query<Mission, string>({
      query: (id) => `missions/${id}`,
      providesTags: (result, error, id) => [{ type: 'Missions', id }],
    }),
    createMission: builder.mutation<Mission, CreateMissionRequest>({
      query: (data) => ({
        url: 'missions',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Missions'],
    }),
    updateMission: builder.mutation<Mission, { id: string; data: UpdateMissionRequest }>({
      query: ({ id, data }) => ({
        url: `missions/${id}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['Missions'],
    }),
    deleteMission: builder.mutation<void, string>({
      query: (id) => ({
        url: `missions/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Missions'],
    }),
    updateMissionStatus: builder.mutation<Mission, { id: string; data: UpdateMissionStatusRequest }>({
      query: ({ id, data }) => ({
        url: `missions/${id}/status`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: ['Missions'],
    }),
    getMissionConfigs: builder.query<MissionConfigsResponse, void>({
      query: () => 'missions/config',
      providesTags: ['MissionConfigs'],
    }),
    getMissionTypeConfig: builder.query<MissionConfigResponse, string>({
      query: (typeId) => `missions/config/${typeId}`,
      providesTags: (result, error, typeId) => [{ type: 'MissionConfigs', id: typeId }],
    }),
    getMissionConfigById: builder.query<GetMissionConfigResponse, string>({
      query: (id) => `missions/${id}/config`,
      providesTags: (result, error, id) => [{ type: 'Missions', id }, { type: 'MissionConfigs', id }],
    }),
  }),
});

export const {
  useGetMissionsQuery,
  useGetMissionQuery,
  useCreateMissionMutation,
  useUpdateMissionMutation,
  useDeleteMissionMutation,
  useUpdateMissionStatusMutation,
  useGetMissionConfigsQuery,
  useGetMissionTypeConfigQuery,
  useGetMissionConfigByIdQuery,
} = missionsApi;

