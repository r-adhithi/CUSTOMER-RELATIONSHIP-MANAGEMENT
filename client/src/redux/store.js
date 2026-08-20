import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import crmReducer from './slices/crmSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    crm: crmReducer,
  },
});
