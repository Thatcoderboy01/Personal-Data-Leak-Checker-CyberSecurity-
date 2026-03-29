import axios from 'axios';
import { store } from '@/store/store';
import { clearCredentials, setCredentials } from '@/store/authSlice';

const baseURL = import.meta.env.VITE_API_BASE_URL ?? '/api/v1';

export const api = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = store.getState().auth.accessToken;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  async (error: unknown) => {
    const err = error as { response?: { status?: number }; config?: { _retry?: boolean; url?: string; headers?: Record<string, string> } };
    const status = err.response?.status;
    const original = err.config;
    if (!original || status !== 401 || original._retry) {
      return Promise.reject(error);
    }
    if (original.url?.includes('/auth/refresh') || original.url?.includes('/auth/login')) {
      return Promise.reject(error);
    }
    original._retry = true;
    const refresh = store.getState().auth.refreshToken;
    if (!refresh) {
      store.dispatch(clearCredentials());
      return Promise.reject(error);
    }
    try {
      const { data } = await axios.post<{ accessToken: string; refreshToken: string }>(
        `${baseURL}/auth/refresh`,
        { refreshToken: refresh }
      );
      store.dispatch(
        setCredentials({
          accessToken: data.accessToken,
          refreshToken: data.refreshToken,
        })
      );
      original.headers = original.headers ?? {};
      original.headers.Authorization = `Bearer ${data.accessToken}`;
      return api(original);
    } catch {
      store.dispatch(clearCredentials());
      return Promise.reject(error);
    }
  }
);
