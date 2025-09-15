import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { storage } from '@/lib/utils';
import { AUTH_CONFIG } from '@/constants';
import type { AuthState, User } from '@/types';

// Initial state
const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
};

// Load persisted auth state
const getPersistedAuthState = (): Partial<AuthState> => {
  if (typeof window === 'undefined') return {};
  
  const token = storage.get(AUTH_CONFIG.TOKEN_KEY);
  const user = storage.get(AUTH_CONFIG.USER_KEY);
  
  if (token && user) {
    return {
      token,
      user,
      isAuthenticated: true,
    };
  }
  
  return {};
};

// Auth slice
const authSlice = createSlice({
  name: 'auth',
  initialState: {
    ...initialState,
    ...getPersistedAuthState(),
  },
  reducers: {
    // Set loading state
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },

    // Set error
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },

    // Login success
    loginSuccess: (state, action: PayloadAction<{ user: User; token: string }>) => {
      const { user, token } = action.payload;
      
      state.user = user;
      state.token = token;
      state.isAuthenticated = true;
      state.isLoading = false;
      state.error = null;
      
      // Persist to localStorage
      storage.set(AUTH_CONFIG.TOKEN_KEY, token);
      storage.set(AUTH_CONFIG.USER_KEY, user);
    },

    // Login failure
    loginFailure: (state, action: PayloadAction<string>) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.isLoading = false;
      state.error = action.payload;
      
      // Clear localStorage
      storage.remove(AUTH_CONFIG.TOKEN_KEY);
      storage.remove(AUTH_CONFIG.USER_KEY);
      storage.remove(AUTH_CONFIG.REFRESH_TOKEN_KEY);
    },

    // Logout
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.isLoading = false;
      state.error = null;
      
      // Clear localStorage
      storage.remove(AUTH_CONFIG.TOKEN_KEY);
      storage.remove(AUTH_CONFIG.USER_KEY);
      storage.remove(AUTH_CONFIG.REFRESH_TOKEN_KEY);
    },

    // Update user profile
    updateUser: (state, action: PayloadAction<Partial<User>>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
        
        // Update in localStorage
        storage.set(AUTH_CONFIG.USER_KEY, state.user);
      }
    },

    // Update token
    updateToken: (state, action: PayloadAction<string>) => {
      state.token = action.payload;
      
      // Update in localStorage
      storage.set(AUTH_CONFIG.TOKEN_KEY, action.payload);
    },

    // Clear error
    clearError: (state) => {
      state.error = null;
    },

    // Initialize auth state (useful for SSR)
    initializeAuth: (state) => {
      const persistedState = getPersistedAuthState();
      return {
        ...state,
        ...persistedState,
      };
    },

    // Set authenticated state
    setAuthenticated: (state, action: PayloadAction<boolean>) => {
      state.isAuthenticated = action.payload;
    },
  },
});

// Export actions
export const {
  setLoading,
  setError,
  loginSuccess,
  loginFailure,
  logout,
  updateUser,
  updateToken,
  clearError,
  initializeAuth,
  setAuthenticated,
} = authSlice.actions;

// Selectors
export const selectAuth = (state: { auth: AuthState }) => state.auth;
export const selectUser = (state: { auth: AuthState }) => state.auth.user;
export const selectToken = (state: { auth: AuthState }) => state.auth.token;
export const selectIsAuthenticated = (state: { auth: AuthState }) => state.auth.isAuthenticated;
export const selectAuthLoading = (state: { auth: AuthState }) => state.auth.isLoading;
export const selectAuthError = (state: { auth: AuthState }) => state.auth.error;

// Export reducer
export default authSlice.reducer;
