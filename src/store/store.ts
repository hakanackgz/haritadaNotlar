import { configureStore } from '@reduxjs/toolkit'
import authReducer from '../store/slice/authSlice'
import profileReducer from "../store/slice/profileSlice"
export const store = configureStore({
  reducer: {
    auth:authReducer,
    profile:profileReducer
  }
})
// Infer the `RootState`,  `AppDispatch`, and `AppStore` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch
export type AppStore = typeof store