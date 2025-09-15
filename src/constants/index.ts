import { UserRole, type NavItem, type SidebarNavItem } from '@/types';

// API Configuration
export const API_CONFIG = {
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api',
  TIMEOUT: 30000,
  RETRY_ATTEMPTS: 3,
} as const;

// Auth Configuration
export const AUTH_CONFIG = {
  TOKEN_KEY: 'auth_token',
  USER_KEY: 'user_data',
  REFRESH_TOKEN_KEY: 'refresh_token',
  SESSION_DURATION: 7 * 24 * 60 * 60 * 1000, // 7 days
} as const;

// App Configuration
export const APP_CONFIG = {
  NAME: 'NextJS Redux Starter',
  DESCRIPTION: 'Professional NextJS starter with Redux, RTK Query, and more',
  VERSION: '1.0.0',
  AUTHOR: 'Your Name',
} as const;

// Routes
export const ROUTES = {
  HOME: '/',
  SIGNIN: '/auth/signin',
  SIGNUP: '/auth/signup',
  DASHBOARD: '/dashboard',
  USER_DASHBOARD: '/dashboard/user',
  ADMIN_DASHBOARD: '/dashboard/admin',
  SUPERADMIN_DASHBOARD: '/dashboard/superadmin',
  PROFILE: '/profile',
  SETTINGS: '/settings',
} as const;

// Public routes that don't require authentication
export const PUBLIC_ROUTES = [
  '/',
  '/auth/signin',
  '/auth/signup',
  '/about',
  '/contact',
] as const;

// Protected routes that require authentication
export const PROTECTED_ROUTES = [
  '/dashboard',
  '/profile',
  '/settings',
] as const;

// Role-based route access
export const ROLE_ROUTES = {
  [UserRole.USER]: ['/dashboard/user'],
  [UserRole.ADMIN]: ['/dashboard/user', '/dashboard/admin'],
  [UserRole.SUPER_ADMIN]: ['/dashboard/user', '/dashboard/admin', '/dashboard/superadmin'],
} as const;

// Navigation items for main navigation
export const MAIN_NAV: NavItem[] = [
  {
    title: 'Home',
    href: '/',
  },
  {
    title: 'About',
    href: '/about',
  },
  {
    title: 'Contact',
    href: '/contact',
  },
];

// Sidebar navigation for dashboard
export const SIDEBAR_NAV: SidebarNavItem[] = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    roles: [UserRole.USER, UserRole.ADMIN, UserRole.SUPER_ADMIN],
  },
  {
    title: 'User Management',
    href: '/dashboard/users',
    roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN],
  },
  {
    title: 'Analytics',
    href: '/dashboard/analytics',
    roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN],
  },
  {
    title: 'Settings',
    href: '/dashboard/settings',
    roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN],
  },
  {
    title: 'System',
    href: '/dashboard/system',
    roles: [UserRole.SUPER_ADMIN],
  },
];

// Form validation messages
export const VALIDATION_MESSAGES = {
  REQUIRED: 'This field is required',
  EMAIL: 'Please enter a valid email address',
  MIN_LENGTH: (length: number) => `Must be at least ${length} characters`,
  MAX_LENGTH: (length: number) => `Must be no more than ${length} characters`,
  PASSWORD_WEAK: 'Password must contain at least 8 characters, one uppercase, one lowercase, and one number',
  PASSWORDS_MATCH: 'Passwords must match',
} as const;

// Toast messages
export const TOAST_MESSAGES = {
  SUCCESS: {
    LOGIN: 'Successfully signed in!',
    LOGOUT: 'Successfully signed out!',
    SIGNUP: 'Account created successfully!',
    PROFILE_UPDATED: 'Profile updated successfully!',
    PASSWORD_CHANGED: 'Password changed successfully!',
  },
  ERROR: {
    LOGIN: 'Invalid credentials. Please try again.',
    LOGOUT: 'Error signing out. Please try again.',
    SIGNUP: 'Error creating account. Please try again.',
    GENERIC: 'Something went wrong. Please try again.',
    NETWORK: 'Network error. Please check your connection.',
    UNAUTHORIZED: 'You are not authorized to access this resource.',
    FORBIDDEN: 'Access denied.',
  },
} as const;

