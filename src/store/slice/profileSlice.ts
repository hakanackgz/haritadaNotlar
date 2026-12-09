import { createSlice } from '@reduxjs/toolkit';

const initialState = {
profileInfo:{}
};
const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {
    setUserInfo:(state,action)=>{
      state.profileInfo=action.payload
    },
      removeProfileData: (state, action) => {
      state.profileInfo={}
    },
  },
});

export const {setUserInfo,removeProfileData} = profileSlice.actions;
export default profileSlice.reducer;
