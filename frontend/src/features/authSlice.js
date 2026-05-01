import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API = axios.create({ baseURL: '/api' });

// createAsyncThunk handles the async request and automatically dispatches
// pending, fulfilled, or rejected actions depending on what happens
export const register = createAsyncThunk('auth/register', async ({ name, email, password }) => {
  const response = await API.post('/users', { name, email, password });
  // save the token so we can attach it to future requests
  localStorage.setItem('token', response.data.token);
  return response.data.user;
});

export const login = createAsyncThunk('auth/login', async ({ email, password }) => {
  const response = await API.post('/users/login', { email, password });
  localStorage.setItem('token', response.data.token);
  return response.data.user;
});

export const getMe = createAsyncThunk('auth/getMe', async () => {
  const token = localStorage.getItem('token');
  const response = await API.get('/users/me', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data.user;
});

const initialState = {
  user: null,
  loading: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      localStorage.removeItem('token');
    },
  },
  // extraReducers handles actions from createAsyncThunk (outside this slice)
  extraReducers: (builder) => {
    builder
      .addCase(register.pending, (state) => {
        state.loading = true;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload; // action.payload is whatever the thunk returned
      })
      .addCase(register.rejected, (state) => {
        state.loading = false;
      })
      .addCase(login.pending, (state) => {
        state.loading = true;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(login.rejected, (state) => {
        state.loading = false;
      })
      .addCase(getMe.pending, (state) => {
        state.loading = true;
      })
      .addCase(getMe.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(getMe.rejected, (state) => {
        state.loading = false;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
