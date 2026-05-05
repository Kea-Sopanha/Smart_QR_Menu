import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  adminOrders: [],
  adminMenuItems: [],
  adminTables: [],
  loading: false,
  error: null,
  successMessage: null,
};

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {
    fetchAdminOrdersStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchAdminOrdersSuccess: (state, action) => {
      state.loading = false;
      state.adminOrders = action.payload;
    },
    fetchAdminOrdersFailed: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    fetchAdminMenuItemsStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchAdminMenuItemsSuccess: (state, action) => {
      state.loading = false;
      state.adminMenuItems = action.payload;
    },
    fetchAdminMenuItemsFailed: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    fetchAdminTablesStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchAdminTablesSuccess: (state, action) => {
      state.loading = false;
      state.adminTables = action.payload;
    },
    fetchAdminTablesFailed: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    setSuccessMessage: (state, action) => {
      state.successMessage = action.payload;
    },
    clearSuccessMessage: (state) => {
      state.successMessage = null;
    },
  },
});

export const {
  fetchAdminOrdersStart,
  fetchAdminOrdersSuccess,
  fetchAdminOrdersFailed,
  fetchAdminMenuItemsStart,
  fetchAdminMenuItemsSuccess,
  fetchAdminMenuItemsFailed,
  fetchAdminTablesStart,
  fetchAdminTablesSuccess,
  fetchAdminTablesFailed,
  setSuccessMessage,
  clearSuccessMessage,
} = adminSlice.actions;

export default adminSlice.reducer;
