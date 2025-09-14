import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { Assessment, AssessmentSession, User, AnalyticsData, RedFlag } from '../types';

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api',
    prepareHeaders: (headers) => {
      headers.set('Content-Type', 'application/json');
      return headers;
    },
  }),
  tagTypes: ['Assessment', 'Session', 'User', 'Analytics', 'RedFlag'],
  endpoints: (builder) => ({
    // Assessment endpoints
    getAssessments: builder.query<Assessment[], void>({
      query: () => 'assessments',
      providesTags: ['Assessment'],
    }),
    getAssessment: builder.query<Assessment, string>({
      query: (id) => `assessments/${id}`,
      providesTags: ['Assessment'],
    }),
    createAssessment: builder.mutation<Assessment, Partial<Assessment>>({
      query: (assessment) => ({
        url: 'assessments',
        method: 'POST',
        body: assessment,
      }),
      invalidatesTags: ['Assessment'],
    }),
    updateAssessment: builder.mutation<Assessment, { id: string; data: Partial<Assessment> }>({
      query: ({ id, data }) => ({
        url: `assessments/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['Assessment'],
    }),
    deleteAssessment: builder.mutation<void, string>({
      query: (id) => ({
        url: `assessments/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Assessment'],
    }),

    // Session endpoints
    createSession: builder.mutation<AssessmentSession, { assessmentId: string; userId: string }>({
      query: (data) => ({
        url: 'sessions',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Session'],
    }),
    getSession: builder.query<AssessmentSession, string>({
      query: (id) => `sessions/${id}`,
      providesTags: ['Session'],
    }),
    updateSession: builder.mutation<AssessmentSession, { id: string; data: Partial<AssessmentSession> }>({
      query: ({ id, data }) => ({
        url: `sessions/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['Session', 'Analytics'],
    }),
    getSessions: builder.query<AssessmentSession[], void>({
      query: () => 'sessions',
      providesTags: ['Session'],
    }),

    // User endpoints
    getUsers: builder.query<User[], void>({
      query: () => 'users',
      providesTags: ['User'],
    }),
    createUser: builder.mutation<User, Partial<User>>({
      query: (user) => ({
        url: 'users',
        method: 'POST',
        body: user,
      }),
      invalidatesTags: ['User'],
    }),

    // Analytics endpoints
    getAnalytics: builder.query<AnalyticsData, void>({
      query: () => 'analytics',
      providesTags: ['Analytics'],
    }),

    // Red flag endpoints
    getRedFlags: builder.query<RedFlag[], void>({
      query: () => 'red-flags',
      providesTags: ['RedFlag'],
    }),
    createRedFlag: builder.mutation<RedFlag, Partial<RedFlag>>({
      query: (redFlag) => ({
        url: 'red-flags',
        method: 'POST',
        body: redFlag,
      }),
      invalidatesTags: ['RedFlag', 'Analytics'],
    }),
  }),
});

export const {
  useGetAssessmentsQuery,
  useGetAssessmentQuery,
  useCreateAssessmentMutation,
  useUpdateAssessmentMutation,
  useDeleteAssessmentMutation,
  useCreateSessionMutation,
  useGetSessionQuery,
  useUpdateSessionMutation,
  useGetSessionsQuery,
  useGetUsersQuery,
  useCreateUserMutation,
  useGetAnalyticsQuery,
  useGetRedFlagsQuery,
  useCreateRedFlagMutation,
} = api;