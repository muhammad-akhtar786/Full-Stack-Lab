import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export const initialAuthState = { user: null, status: 'idle', error: null };

export const login = createAsyncThunk('auth/login', async ({ email, password }, { rejectWithValue }) => {
  await new Promise((resolve) => setTimeout(resolve, 700));
  if (email === 'student@lab.com' && password === 'Lab14@pass') {
    return { name: 'Student', email };
  }
  return rejectWithValue('Invalid email or password');
}, {
  condition: (_, { getState }) => getState().auth.status !== 'loading',
});

const auth = createSlice({
  name: 'auth',
  initialState: initialAuthState,
  reducers: {
    logout: () => initialAuthState,
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(login.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(login.fulfilled, (state, { payload }) => {
        state.user = payload;
        state.status = 'succeeded';
      })
      .addCase(login.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload ?? action.error.message;
      });
  },
});

export const { logout, clearError } = auth.actions;
export const selectAuth = (state) => state.auth;
export const selectUser = (state) => state.auth.user;
export default auth.reducer;
