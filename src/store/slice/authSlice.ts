import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isLogin: false,
  userUid: '',
};
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    userLogin: (state, action) => {
      (state.isLogin = true), (state.userUid = action.payload);
    },
    removeAuthData: (state, action) => {
      (state.isLogin = false), (state.userUid = '');
    },
  },
});

export const { userLogin, removeAuthData } = authSlice.actions;
export default authSlice.reducer;
