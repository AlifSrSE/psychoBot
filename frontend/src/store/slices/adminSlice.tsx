import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AdminState {
  selectedTab: 'dashboard' | 'assessments' | 'sessions' | 'users' | 'red-flags' | 'settings' | 'export';
  showRedFlagModal: boolean;
  selectedRedFlag: any;
  dateRange: { start: string; end: string };
}

const initialState: AdminState = {
  selectedTab: 'dashboard',
  showRedFlagModal: false,
  selectedRedFlag: null,
  dateRange: {
    start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0],
  },
};

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {
    setSelectedTab: (state, action: PayloadAction<AdminState['selectedTab']>) => {
      state.selectedTab = action.payload;
    },
    setShowRedFlagModal: (state, action: PayloadAction<boolean>) => {
      state.showRedFlagModal = action.payload;
    },
    setSelectedRedFlag: (state, action: PayloadAction<any>) => {
      state.selectedRedFlag = action.payload;
    },
    setDateRange: (state, action: PayloadAction<{ start: string; end: string }>) => {
      state.dateRange = action.payload;
    },
  },
});

export const { setSelectedTab, setShowRedFlagModal, setSelectedRedFlag, setDateRange } = adminSlice.actions;
export default adminSlice.reducer;