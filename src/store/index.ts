import { configureStore } from '@reduxjs/toolkit';
import { api } from './api';
import chatReducer from './Slices/chatSlice';
import assessmentReducer from './Slices/assessmentSlice';
import adminReducer from './Slices/adminSlice';

export const store = configureStore({
  reducer: {
    [api.reducerPath]: api.reducer,
    chat: chatReducer,
    assessment: assessmentReducer,
    admin: adminReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;