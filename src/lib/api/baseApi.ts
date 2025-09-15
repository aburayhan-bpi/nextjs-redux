import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { API_CONFIG, AUTH_CONFIG } from '@/constants';
import { storage } from '@/lib/utils';
import type { ApiResponse, ApiError } from '@/types';

// Base query with authentication
const baseQuery = fetchBaseQuery({
  baseUrl: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  prepareHeaders: (headers, { getState }) => {
    // Get token from localStorage or Redux state
    const token = storage.get(AUTH_CONFIG.TOKEN_KEY);
    
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
    
    headers.set('Content-Type', 'application/json');
    return headers;
  },
});

// Base query with retry and error handling
const baseQueryWithRetry = async (args: any, api: any, extraOptions: any) => {
  let result = await baseQuery(args, api, extraOptions);
  
  // Handle token refresh on 401
  if (result.error && result.error.status === 401) {
    const refreshToken = storage.get(AUTH_CONFIG.REFRESH_TOKEN_KEY);
    
    if (refreshToken) {
      // Try to refresh token
      const refreshResult = await baseQuery(
        {
          url: '/auth/refresh',
          method: 'POST',
          body: { refreshToken },
        },
        api,
        extraOptions
      );
      
      if (refreshResult.data) {
        const { token } = refreshResult.data as any;
        storage.set(AUTH_CONFIG.TOKEN_KEY, token);
        
        // Retry original request
        result = await baseQuery(args, api, extraOptions);
      } else {
        // Refresh failed, clear tokens and redirect to login
        storage.remove(AUTH_CONFIG.TOKEN_KEY);
        storage.remove(AUTH_CONFIG.REFRESH_TOKEN_KEY);
        storage.remove(AUTH_CONFIG.USER_KEY);
        
        // Dispatch logout action
        api.dispatch({ type: 'auth/logout' });
        
        // Redirect to login
        if (typeof window !== 'undefined') {
          window.location.href = '/auth/signin';
        }
      }
    } else {
      // No refresh token, clear everything
      storage.remove(AUTH_CONFIG.TOKEN_KEY);
      storage.remove(AUTH_CONFIG.USER_KEY);
      
      // Dispatch logout action
      api.dispatch({ type: 'auth/logout' });
      
      // Redirect to login
      if (typeof window !== 'undefined') {
        window.location.href = '/auth/signin';
      }
    }
  }
  
  return result;
};

// Base API slice
export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithRetry,
  tagTypes: ['User', 'Auth', 'Dashboard'],
  endpoints: () => ({}),
});

// Export hooks
export const {} = baseApi;
