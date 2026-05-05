import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: JSON.parse(localStorage.getItem('cartItems')) || [],
  totalPrice: 0,
  specialRequests: localStorage.getItem('specialRequests') || '',
  paymentMethod: localStorage.getItem('paymentMethod') || 'cash',
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { id, name, price, category_id } = action.payload;
      const existingItem = state.items.find((item) => item.id === id);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({
          id,
          name,
          price,
          category_id,
          quantity: 1,
          specialRequest: '',
        });
      }

      localStorage.setItem('cartItems', JSON.stringify(state.items));
      calculateTotal(state);
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
      localStorage.setItem('cartItems', JSON.stringify(state.items));
      calculateTotal(state);
    },
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.items.find((item) => item.id === id);

      if (item) {
        if (quantity <= 0) {
          state.items = state.items.filter((item) => item.id !== id);
        } else {
          item.quantity = quantity;
        }
      }

      localStorage.setItem('cartItems', JSON.stringify(state.items));
      calculateTotal(state);
    },
    updateSpecialRequest: (state, action) => {
      const { id, specialRequest } = action.payload;
      const item = state.items.find((item) => item.id === id);

      if (item) {
        item.specialRequest = specialRequest;
      }

      localStorage.setItem('cartItems', JSON.stringify(state.items));
    },
    setSpecialRequests: (state, action) => {
      state.specialRequests = action.payload;
      localStorage.setItem('specialRequests', action.payload);
    },
    setPaymentMethod: (state, action) => {
      state.paymentMethod = action.payload;
      localStorage.setItem('paymentMethod', action.payload);
    },
    clearCart: (state) => {
      state.items = [];
      state.specialRequests = '';
      state.paymentMethod = 'cash';
      state.totalPrice = 0;
      localStorage.removeItem('cartItems');
      localStorage.removeItem('specialRequests');
      localStorage.removeItem('paymentMethod');
    },
  },
});

const calculateTotal = (state) => {
  state.totalPrice = state.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
};

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  updateSpecialRequest,
  setSpecialRequests,
  setPaymentMethod,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
