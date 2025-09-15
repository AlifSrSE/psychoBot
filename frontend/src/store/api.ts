import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// Define the API base URL - this should match your backend server
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Define the base query with common configuration
const baseQuery = fetchBaseQuery({
  baseUrl: API_BASE_URL,
  prepareHeaders: (headers, { getState }) => {
    // Add auth token if available
    const token = (getState() as any)?.auth?.token;
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

// Create the main API slice
export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery,
  tagTypes: ['CreditScore', 'User', 'Analytics'],
  endpoints: (builder) => ({
    // Credit Score endpoints
    calculateCreditScore: builder.mutation({
      query: (data) => ({
        url: '/credit-scores/calculate',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['CreditScore'],
    }),

    validateCalculation: builder.mutation({
      query: (data) => ({
        url: '/credit-scores/validate',
        method: 'POST',
        body: data,
      }),
    }),

    getCreditScore: builder.query({
      query: (applicationId) => `/credit-scores/${applicationId}`,
      providesTags: (result, error, id) => [{ type: 'CreditScore', id }],
    }),

    getBorrowerCreditScores: builder.query({
      query: ({ borrowerId, page = 1, limit = 10 }) =>
        `/credit-scores/borrower/${borrowerId}?page=${page}&limit=${limit}`,
      providesTags: ['CreditScore'],
    }),

    updateCreditScore: builder.mutation({
      query: ({ applicationId, ...data }) => ({
        url: `/credit-scores/${applicationId}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, { applicationId }) => [
        { type: 'CreditScore', id: applicationId },
        'CreditScore',
      ],
    }),

    getCreditScoreStats: builder.query({
      query: () => '/credit-scores/stats/overview',
      providesTags: ['Analytics'],
    }),

    // Health check
    healthCheck: builder.query({
      query: () => '/health',
    }),
  }),
});

// Export hooks for usage in components
export const {
  useCalculateCreditScoreMutation,
  useValidateCalculationMutation,
  useGetCreditScoreQuery,
  useGetBorrowerCreditScoresQuery,
  useUpdateCreditScoreMutation,
  useGetCreditScoreStatsQuery,
  useHealthCheckQuery,
} = apiSlice;

// Export the reducer
export default apiSlice.reducer;