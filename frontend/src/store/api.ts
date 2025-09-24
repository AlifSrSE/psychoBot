import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

// Define the API base URL - this should match your backend server
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Types for credit scoring chatbot
export interface ChatbotQuestion {
  id: string;
  segment: number;
  segmentName: string;
  question: string;
  variable: string;
  options: string[] | Array<{ label: string; points: number }>;
  inputType?: 'text' | 'numeric' | 'select';
  required?: boolean;
  validation?: {
    min?: number;
    max?: number;
    pattern?: string;
  };
}

export interface ChatbotSession {
  sessionId: string;
  borrowerId: string;
  applicationId?: string;
  currentSegment: number;
  currentQuestionIndex: number;
  responses: Array<{
    questionId: string;
    segment: number;
    segmentName: string;
    variable: string;
    answer: string | number;
    timestamp: string;
  }>;
  status: 'in_progress' | 'completed' | 'abandoned';
  progress: {
    currentSegment: number;
    currentQuestionIndex: number;
    totalQuestions: number;
    completedQuestions: number;
    percentageComplete: number;
  };
  scores?: {
    dataPointsScore: number;
    creditRatiosScore: number;
    borrowerAttributesScore: number;
    psychometricScore: number;
    totalScore: number;
    grade: 'A' | 'B' | 'C' | 'R';
    componentBreakdown: {
      dataPoints: number;
      creditRatios: number;
      borrowerAttributes: number;
      psychometric: number;
    };
  };
}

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
  tagTypes: ['CreditScore', 'User', 'Analytics', 'Chatbot'],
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

    // Credit Scoring Chatbot endpoints
    startChatbotSession: builder.mutation({
      query: (data) => ({
        url: '/chatbot/start',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Chatbot'],
    }),

    getChatbotQuestion: builder.query({
      query: (sessionId) => `/chatbot/${sessionId}/question`,
      providesTags: (result, error, sessionId) => [{ type: 'Chatbot', id: sessionId }],
    }),

    submitChatbotAnswer: builder.mutation({
      query: ({ sessionId, answer }) => ({
        url: `/chatbot/${sessionId}/answer`,
        method: 'POST',
        body: { answer },
      }),
      invalidatesTags: (result, error, { sessionId }) => [
        { type: 'Chatbot', id: sessionId },
        'Chatbot',
      ],
    }),

    getChatbotProgress: builder.query({
      query: (sessionId) => `/chatbot/${sessionId}/progress`,
      providesTags: (result, error, sessionId) => [{ type: 'Chatbot', id: sessionId }],
    }),

    getChatbotResults: builder.query({
      query: (sessionId) => `/chatbot/${sessionId}/results`,
      providesTags: (result, error, sessionId) => [{ type: 'Chatbot', id: sessionId }],
    }),

    getBorrowerChatbotSessions: builder.query({
      query: ({ borrowerId, page = 1, limit = 10, status }) =>
        `/chatbot/borrower/${borrowerId}?page=${page}&limit=${limit}${status ? `&status=${status}` : ''}`,
      providesTags: ['Chatbot'],
    }),

    abandonChatbotSession: builder.mutation({
      query: (sessionId) => ({
        url: `/chatbot/${sessionId}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, sessionId) => [
        { type: 'Chatbot', id: sessionId },
        'Chatbot',
      ],
    }),

    getChatbotStats: builder.query({
      query: () => '/chatbot/stats/overview',
      providesTags: ['Analytics'],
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
  // Credit Scoring Chatbot hooks
  useStartChatbotSessionMutation,
  useGetChatbotQuestionQuery,
  useSubmitChatbotAnswerMutation,
  useGetChatbotProgressQuery,
  useGetChatbotResultsQuery,
  useGetBorrowerChatbotSessionsQuery,
  useAbandonChatbotSessionMutation,
  useGetChatbotStatsQuery,
} = apiSlice;

// Export the reducer
export default apiSlice.reducer;