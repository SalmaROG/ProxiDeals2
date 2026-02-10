import axios from "axios";
import * as Sentry from 'sentry-expo';
import { getAccessToken, getRefreshToken, saveTokens, clearTokens } from "../utils/tokenManager";
import { API_CONFIG } from "../config/app.config";

const loginApi = axios.create({
  baseURL: API_CONFIG.baseURL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

loginApi.interceptors.request.use(
  async (config) => {
    
    const token = await getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    config.metadata = {
      startTime: Date.now(),
      endpoint: config.url,
      method: config.method?.toUpperCase() || 'UNKNOWN',
    };

    Sentry.Native.addBreadcrumb({
      category: 'api',
      message: `${config.metadata.method} ${config.url}`,
      level: 'info',
      data: {
        url: config.url,
        method: config.method,
      },
    });

    return config;
  },
  (error) => {
    Sentry.Native.captureException(error);
    return Promise.reject(error);
  }
);

// Response interceptor
loginApi.interceptors.response.use(
  (response) => {
    if (response.config.metadata) {
      const duration = Date.now() - response.config.metadata.startTime;
      const { method, endpoint } = response.config.metadata;

      console.log(`${method} ${endpoint}: ${duration}ms (${response.status})`);

      if (duration > 3000) {
        Sentry.Native.captureMessage(`Slow API response: ${method} ${endpoint}`, {
          level: 'warning',
          extra: { duration, status: response.status, endpoint, method },
        });
      }
    }

    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    if (originalRequest?.metadata) {
      const duration = Date.now() - originalRequest.metadata.startTime;
      const { method, endpoint } = originalRequest.metadata;

      console.error(`${method} ${endpoint}: ${duration}ms (${error.response?.status || 'No response'})`);
    }

    // Refresh token si 401
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = await getRefreshToken();

        if (!refreshToken) {
          await clearTokens();

          Sentry.Native.captureMessage('User logged out - no refresh token', {
            level: 'info',
          });

          return Promise.reject(error);
        }

        const response = await axios.post(
          `${API_CONFIG.baseURL}/auth/refresh`,
          { refresh_token: refreshToken }
        );

        if (response.data.access_token) {
          await saveTokens(
            response.data.access_token,
            response.data.refresh_token
          );

          originalRequest.headers.Authorization = `Bearer ${response.data.access_token}`;
          return loginApi(originalRequest);
        }
      } catch (refreshError) {
        await clearTokens();

        Sentry.Native.captureException(refreshError, {
          tags: { error_type: 'refresh_token_failed' },
        });

        return Promise.reject(refreshError);
      }
    }

    // Capturer l'erreur dans Sentry
    Sentry.Native.captureException(error, {
      tags: {
        api_endpoint: error.config?.url,
        api_method: error.config?.method,
        status_code: error.response?.status,
      },
      extra: {
        response: error.response?.data,
        status: error.response?.status,
      },
    });

    return Promise.reject(error);
  }
);

export default loginApi;