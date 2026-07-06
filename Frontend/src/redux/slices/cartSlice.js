import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  coupon: null
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const key = action.payload.cartKey || action.payload.id;
      const existing = state.items.find((item) => (item.cartKey || item.id) === key);
      if (existing) {
        existing.quantity += 1;
        return;
      }
      state.items.push({ ...action.payload, cartKey: key, quantity: action.payload.quantity || 1 });
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((item) => (item.cartKey || item.id) !== action.payload);
    },
    updateQuantity: (state, action) => {
      const item = state.items.find((cartItem) => (cartItem.cartKey || cartItem.id) === action.payload.key);
      if (item) {
        item.quantity = Math.max(1, action.payload.quantity);
      }
    },
    applyCoupon: (state, action) => {
      state.coupon = action.payload;
    },
    removeCoupon: (state) => {
      state.coupon = null;
    },
    clearCart: (state) => {
      state.items = [];
      state.coupon = null;
    }
  }
});

export const { addToCart, removeFromCart, updateQuantity, applyCoupon, removeCoupon, clearCart } =
  cartSlice.actions;
export default cartSlice.reducer;
