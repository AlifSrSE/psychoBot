import { configureStore } from '@reduxjs/toolkit';
import { apiSlice } from './api';
import chatReducer from './slices/chatSlice';
import assessmentReducer from './slices/assessmentSlice';
import adminReducer from './slices/adminSlice';

export const store = configureStore({
  reducer: {
    [apiSlice.reducerPath]: apiSlice.reducer,
    chat: chatReducer,
    assessment: assessmentReducer,
    admin: adminReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;