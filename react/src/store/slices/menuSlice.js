import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  categories: [],
  menuItems: [],
  filteredMenuItems: [],
  selectedCategory: null,
  loading: false,
  error: null,
};

const menuSlice = createSlice({
  name: 'menu',
  initialState,
  reducers: {
    fetchCategoriesStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchCategoriesSuccess: (state, action) => {
      state.loading = false;
      state.categories = action.payload;
    },
    fetchCategoriesFailed: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    fetchMenuItemsStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchMenuItemsSuccess: (state, action) => {
      state.loading = false;
      state.menuItems = action.payload;
      state.filteredMenuItems = action.payload;
    },
    fetchMenuItemsFailed: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    filterByCategory: (state, action) => {
      state.selectedCategory = action.payload;
      if (action.payload === null) {
        state.filteredMenuItems = state.menuItems;
      } else {
        state.filteredMenuItems = state.menuItems.filter(
          (item) => item.category_id === action.payload
        );
      }
    },
    toggleItemAvailability: (state, action) => {
      const item = state.menuItems.find((item) => item.id === action.payload);
      if (item) {
        item.is_available = !item.is_available;
      }
    },
  },
});

export const {
  fetchCategoriesStart,
  fetchCategoriesSuccess,
  fetchCategoriesFailed,
  fetchMenuItemsStart,
  fetchMenuItemsSuccess,
  fetchMenuItemsFailed,
  filterByCategory,
  toggleItemAvailability,
} = menuSlice.actions;

export default menuSlice.reducer;
