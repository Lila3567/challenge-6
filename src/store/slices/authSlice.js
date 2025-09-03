import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentUser: null,
  users: [
    { username: 'user1', password: 'pass1', videos: [] },
    { username: 'user2', password: 'pass2', videos: [] },
  ],
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action) => {
      const { username, password } = action.payload;
      const user = state.users.find(u => u.username === username && u.password === password);
      if (user) {
        state.currentUser = user;
      }
    },
    logout: (state) => {
      state.currentUser = null;
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;