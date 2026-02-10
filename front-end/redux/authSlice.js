
import { createSlice } from '@reduxjs/toolkit';
import { loginUser } from './AuthThunk';


const initialState = 
{
  isLoggedIn: false, 
  token:null,
  user: null,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.isLoggedIn = false;
      state.token = null;
      state.user = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => 
  {
    builder
      .addCase(loginUser.pending, (state) => 
      {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.isLoggedIn = true;
        state.token = action.payload;
        state.user = action.payload.user;
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.token = null;
        state.user = null;
        state.isLoggedIn = false;
        state.error = action.payload;
      });
  },
});


export const { logout } = authSlice.actions;

export default authSlice.reducer;