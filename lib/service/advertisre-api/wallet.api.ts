import { axiosBaseQuery } from "@/lib/axiosBaseQuery";
import {
  ApiResponse,
  TopUpRequest,
  TransactionHistory,
  TransactionHistoryQuery,
  VerifyPaymentRequest,
  Wallet,
} from "@/lib/interfaces";
import { createApi } from "@reduxjs/toolkit/query/react";

export const walletApi = createApi({
  reducerPath: "walletApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: ["Wallet", "Transactions"],
  endpoints: (builder) => ({
    getWallet: builder.query<Wallet, void>({
      query: () => ({ url: "/wallet", method: "GET" }),
      transformResponse: (response: ApiResponse<Wallet>) => response.data,
      providesTags: ["Wallet"],
      // Logging out does not clear the store, so never keep a balance that
      // the next account on this browser could see.
      keepUnusedDataFor: 0,
    }),

    getTransactionHistory: builder.query<
      TransactionHistory,
      TransactionHistoryQuery
    >({
      query: (params) => ({ url: "/payments/history", method: "GET", params }),
      transformResponse: (response: ApiResponse<TransactionHistory>) =>
        response.data,
      providesTags: ["Transactions"],
      // Same reason as the balance above.
      keepUnusedDataFor: 0,
    }),

    // Payment responses stay `unknown` on purpose: they must go through
    // `features/advertiser/validators` before they are used.
    topUpWallet: builder.mutation<unknown, TopUpRequest>({
      query: (data) => ({ url: "/payments/top-up", method: "POST", data }),
      transformResponse: (response: ApiResponse<unknown>) => response.data,
      // Every attempt is saved, even one that the gateway refused.
      invalidatesTags: ["Transactions"],
    }),

    verifyPayment: builder.mutation<unknown, VerifyPaymentRequest>({
      query: (data) => ({ url: "/payments/verify", method: "POST", data }),
      transformResponse: (response: ApiResponse<unknown>) => response.data,
      invalidatesTags: ["Wallet", "Transactions"],
    }),
  }),
});

export const {
  useGetWalletQuery,
  useGetTransactionHistoryQuery,
  useTopUpWalletMutation,
  useVerifyPaymentMutation,
} = walletApi;
