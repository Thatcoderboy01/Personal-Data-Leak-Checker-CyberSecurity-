import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

const STORAGE_KEY = 'leakchecker_auth';

export interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  email: string | null;
}

function loadInitial(): AuthState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { accessToken: null, refreshToken: null, email: null };
    return JSON.parse(raw) as AuthState;
  } catch {
    return { accessToken: null, refreshToken: null, email: null };
  }
}

const initialState: AuthState = loadInitial();

function persist(state: AuthState) {
  if (!state.accessToken && !state.refreshToken) {
    localStorage.removeItem(STORAGE_KEY);
    return;
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{ accessToken: string; refreshToken: string; email?: string | null }>
    ) => {
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      if (action.payload.email !== undefined) state.email = action.payload.email;
      persist(state);
    },
    setEmail: (state, action: PayloadAction<string | null>) => {
      state.email = action.payload;
      persist(state);
    },
    clearCredentials: (state) => {
      state.accessToken = null;
      state.refreshToken = null;
      state.email = null;
      persist(state);
    },
  },
});

export const { setCredentials, setEmail, clearCredentials } = authSlice.actions;
export const authReducer = authSlice.reducer;
