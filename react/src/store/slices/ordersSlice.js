import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentOrder: null,
  orders: [],
  orderStatus: null,
  loading: false,
  error: null,
  pollInterval: null,
};

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    createOrderStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    createOrderSuccess: (state, action) => {
      state.loading = false;
      state.currentOrder = action.payload;
      state.orderStatus = 'pending';
    },
    createOrderFailed: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    fetchOrdersStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchOrdersSuccess: (state, action) => {
      state.loading = false;
      state.orders = action.payload;
    },
    fetchOrdersFailed: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    fetchOrderStatusSuccess: (state, action) => {
      state.currentOrder = action.payload;
      state.orderStatus = action.payload.status;
    },
    updateOrderStatusStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    updateOrderStatusSuccess: (state, action) => {
      state.loading = false;
      state.currentOrder = action.payload;
      state.orderStatus = action.payload.status;
    },
    updateOrderStatusFailed: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    setPollInterval: (state, action) => {
      state.pollInterval = action.payload;
    },
    clearCurrentOrder: (state) => {
      state.currentOrder = null;
      state.orderStatus = null;
    },
  },
});

export const {
  createOrderStart,
  createOrderSuccess,
  createOrderFailed,
  fetchOrdersStart,
  fetchOrdersSuccess,
  fetchOrdersFailed,
  fetchOrderStatusSuccess,
  updateOrderStatusStart,
  updateOrderStatusSuccess,
  updateOrderStatusFailed,
  setPollInterval,
  clearCurrentOrder,
} = ordersSlice.actions;

export default ordersSlice.reducer;
