import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Assessment, AssessmentSession } from '../../types';

interface AssessmentState {
  currentAssessment: Assessment | null;
  currentSession: AssessmentSession | null;
  selectedCategory: string | null;
  isLoading: boolean;
}

const initialState: AssessmentState = {
  currentAssessment: null,
  currentSession: null,
  selectedCategory: null,
  isLoading: false,
};

const assessmentSlice = createSlice({
  name: 'assessment',
  initialState,
  reducers: {
    setCurrentAssessment: (state, action: PayloadAction<Assessment | null>) => {
      state.currentAssessment = action.payload;
    },
    setCurrentSession: (state, action: PayloadAction<AssessmentSession | null>) => {
      state.currentSession = action.payload;
    },
    setSelectedCategory: (state, action: PayloadAction<string | null>) => {
      state.selectedCategory = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    updateSessionProgress: (state, action: PayloadAction<Partial<AssessmentSession>>) => {
      if (state.currentSession) {
        state.currentSession = { ...state.currentSession, ...action.payload };
      }
    },
  },
});

export const {
  setCurrentAssessment,
  setCurrentSession,
  setSelectedCategory,
  setLoading,
  updateSessionProgress,
} = assessmentSlice.actions;
export default assessmentSlice.reducer;