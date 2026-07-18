// WHY REDUX TOOLKIT? 
// In a dashboard, many different components (Navbar, Sidebar, Profile page) need to know if the user is logged in. 
// Instead of passing "isAuthenticated" down through 10 layers of components, we keep it in a global "store" (Redux).
// Redux Toolkit is the modern, official way to write Redux—it removes a lot of boilerplate code.

import { createSlice } from '@reduxjs/toolkit';

// WHY INITIAL STATE?
// When the app first loads, we need to know the default values.
// We check localStorage because if the user refreshes the page, we don't want them to get logged out.
const initialState = {
  user: null,
  token: localStorage.getItem('token') || null,
  isAuthenticated: !!localStorage.getItem('token'),
};

// WHY A SLICE?
// A slice represents one feature of our app's global state. 
// Later we might have a "walletSlice" or "transactionSlice". This one is purely for authentication.
const authSlice = createSlice({
  name: 'auth',
  initialState,

  // WHY REDUCERS?
  // Reducers are the only functions allowed to modify the state.
  // Components dispatch these actions (e.g., clicking 'Login' triggers loginSuccess).
  reducers: {
    loginSuccess: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      // We save to localStorage so the session survives a page refresh
      localStorage.setItem('token', action.payload.token);
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      // Clear localStorage on logout
      localStorage.removeItem('token');
    },
  },
});

// We export the actions so our UI buttons can trigger them
export const { loginSuccess, logout } = authSlice.actions;

// We export the reducer so our main store can combine it with other slices
export default authSlice.reducer;
