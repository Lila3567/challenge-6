import { configureStore } from '@reduxjs/toolkit';
import videosReducer from './slices/videosSlice';
import authReducer from './slices/authSlice';

export const store = configureStore({
  reducer: {
    videos: videosReducer,
    auth: authReducer,
  },
});