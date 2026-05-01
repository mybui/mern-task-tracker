import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API = axios.create({ baseURL: '/api' });

export const getTasks = createAsyncThunk('tasks/getTasks', async () => {
  const token = localStorage.getItem('token');
  const response = await API.get('/tasks', {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
});

export const createTask = createAsyncThunk('tasks/createTask', async (text) => {
  const token = localStorage.getItem('token');
  const response = await API.post('/tasks', { text }, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
});

export const updateTask = createAsyncThunk('tasks/updateTask', async ({ id, ...updates }) => {
  const token = localStorage.getItem('token');
  const response = await API.put(`/tasks/${id}`, updates, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
});

export const deleteTask = createAsyncThunk('tasks/deleteTask', async (id) => {
  const token = localStorage.getItem('token');
  await API.delete(`/tasks/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return id;
});

const initialState = {
  tasks: [],
  loading: false,
};

const taskSlice = createSlice({
  name: 'tasks',
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(getTasks.pending, (state) => {
        state.loading = true;
      })
      .addCase(getTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload;
      })
      .addCase(getTasks.rejected, (state) => {
        state.loading = false;
      })
      .addCase(createTask.fulfilled, (state, action) => {
        state.tasks.push(action.payload);
      })
      .addCase(updateTask.fulfilled, (state, action) => {
        // find the task in the array and replace it with the updated version from the server
        const index = state.tasks.findIndex((t) => t._id === action.payload._id);
        if (index !== -1) {
          state.tasks[index] = action.payload;
        }
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        // action.payload is the id we returned from the thunk - filter it out
        state.tasks = state.tasks.filter((t) => t._id !== action.payload);
      });
  },
});

export default taskSlice.reducer;
