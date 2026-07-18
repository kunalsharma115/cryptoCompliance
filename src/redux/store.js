// WHY CONFIGURE STORE?
// This file creates the actual central database for our application.
// @reduxjs/toolkit gives us `configureStore` which automatically sets up good defaults
// (like the Redux DevTools extension so we can debug our state in the browser).

import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';

export const store = configureStore({
  // WHY REDUCER OBJECT?
  // We combine all our individual "slices" into one big object here.
  // Right now we only have `auth`, but later it might look like:
  // auth: authReducer, wallets: walletReducer, transactions: txReducer
  reducer: {
    auth: authReducer,
  },
});
