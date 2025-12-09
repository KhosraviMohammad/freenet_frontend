import { createApi } from '@reduxjs/toolkit/query/react';
import { WalletBalance } from '@/interfaces/wallet';
import { baseQueryWithReauth } from './baseApi';

export const walletApi = createApi({
  reducerPath: 'walletApi',
  baseQuery: baseQueryWithReauth(process.env.NEXT_PUBLIC_WALLET_SERVICE_BASE_URL),
  tagTypes: ['WalletBalance'],
  endpoints: (builder) => ({
    getUserBalance: builder.query<WalletBalance, string>({
      query: (nationalCode) => ({
        url: `admin/wallets/${nationalCode}/balance`,
        method: 'GET',
      }),
      providesTags: (result, error, nationalCode) => [{ type: 'WalletBalance', id: nationalCode }],
    }),
    getSelfUserBalance: builder.query<WalletBalance, void>({
      query: () => ({
        url: `wallet/me/balance`,
        method: 'GET',
      }),
      providesTags: (result, error) => [{ type: 'WalletBalance' }],
    }),
  }),
});

export const { 
  useGetUserBalanceQuery,
  useGetSelfUserBalanceQuery,
} = walletApi;

