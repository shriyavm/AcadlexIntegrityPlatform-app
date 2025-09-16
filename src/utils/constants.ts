// Application Constants
export const APP_CONFIG = {
  name: 'AcadLex Integrity',
  version: '1.0.0',
  description: 'Certificate verification and academic integrity platform',
  tagline: 'Trust but Verify',
  author: 'AcadLex Team',
  website: 'https://acadlex.com',
  support: 'support@acadlex.com'
};

// Authentication Constants
export const AUTH_CONFIG = {
  masterPassword: 'acadlex2024',
  sessionKey: 'acadlex_user',
  tokenExpiry: 3600000, // 1 hour in milliseconds
  maxLoginAttempts: 5,
  lockoutDuration: 900000 // 15 minutes in milliseconds
};

// User Roles and Permissions
export const USER_ROLES = {
  STUDENT: 'student',
  TEACHER: 'teacher',
  ADMIN: 'admin'
} as const;

export const PERMISSIONS = {
  [USER_ROLES.STUDENT]: [
    'upload_certificate',
    'view_own_certificates',
    'delete_own_certificates',
    'request_verification'
  ],
  [USER_ROLES.TEACHER]: [
    'view_student_certificates',
    'create_suspicious_reports',
    'view_reports',
    'edit_reports',
    'delete_reports',
    'use_verification_tools'
  ],
  [USER_ROLES.ADMIN]: [
    'manage_users',
    'create_users',
    'edit_users',
    'delete_users',
    'suspend_users',
    'manage_blacklist',
    'view_analytics',
    'system_settings',
    'update_master_password'
  ]
};

// File Upload Constants
export const FILE_CONFIG = {
  maxSize: 10 * 1024 * 1024, // 10MB
  allowedTypes: [
    'application/pdf',
    'image/jpeg',
    'image/jpg',
    'image/png'
  ],
  allowedExtensions: ['.pdf', '.jpg', '.jpeg', '.png'],
  uploadEndpoint: '/api/upload',
  processingTimeout: 30000 // 30 seconds
};

// Certificate Status Constants
export const CERTIFICATE_STATUS = {
  PENDING: 'pending',
  VERIFIED: 'verified',
  FLAGGED: 'flagged',
  REJECTED: 'rejected'
} as const;

// Trust Score Thresholds
export const TRUST_SCORE = {
  HIGH: 90,
  MEDIUM: 70,
  LOW: 50,
  CRITICAL: 30
};

// Report Status Constants
export const REPORT_STATUS = {
  OPEN: 'open',
  INVESTIGATING: 'investigating',
  RESOLVED: 'resolved',
  DISMISSED: 'dismissed'
} as const;

// Blacklist Types
export const BLACKLIST_TYPES = {
  CERTIFICATE: 'certificate',
  USER: 'user',
  INSTITUTION: 'institution'
} as const;

// UI Constants
export const UI_CONFIG = {
  animationDuration: 200,
  debounceDelay: 300,
  toastDuration: 5000,
  modalZIndex: 50,
  headerHeight: 64,
  sidebarWidth: 256
};

// Color Scheme
export const COLORS = {
  primary: {
    50: '#eff6ff',
    100: '#dbeafe',
    200: '#bfdbfe',
    300: '#93c5fd',
    400: '#60a5fa',
    500: '#3b82f6',
    600: '#2563eb',
    700: '#1d4ed8',
    800: '#1e40af',
    900: '#1e3a8a'
  },
  success: {
    50: '#f0fdf4',
    100: '#dcfce7',
    200: '#bbf7d0',
    300: '#86efac',
    400: '#4ade80',
    500: '#22c55e',
    600: '#16a34a',
    700: '#15803d',
    800: '#166534',
    900: '#14532d'
  },
  warning: {
    50: '#fffbeb',
    100: '#fef3c7',
    200: '#fde68a',
    300: '#fcd34d',
    400: '#fbbf24',
    500: '#f59e0b',
    600: '#d97706',
    700: '#b45309',
    800: '#92400e',
    900: '#78350f'
  },
  error: {
    50: '#fef2f2',
    100: '#fee2e2',
    200: '#fecaca',
    300: '#fca5a5',
    400: '#f87171',
    500: '#ef4444',
    600: '#dc2626',
    700: '#b91c1c',
    800: '#991b1b',
    900: '#7f1d1d'
  }
};

// API Endpoints (for future backend integration)
export const API_ENDPOINTS = {
  auth: {
    login: '/api/auth/login',
    logout: '/api/auth/logout',
    refresh: '/api/auth/refresh',
    verify: '/api/auth/verify'
  },
  users: {
    list: '/api/users',
    create: '/api/users',
    update: '/api/users/:id',
    delete: '/api/users/:id',
    suspend: '/api/users/:id/suspend'
  },
  certificates: {
    upload: '/api/certificates/upload',
    list: '/api/certificates',
    verify: '/api/certificates/:id/verify',
    delete: '/api/certificates/:id'
  },
  reports: {
    create: '/api/reports',
    list: '/api/reports',
    update: '/api/reports/:id',
    delete: '/api/reports/:id'
  },
  blacklist: {
    add: '/api/blacklist',
    remove: '/api/blacklist/:id',
    list: '/api/blacklist'
  },
  analytics: {
    dashboard: '/api/analytics/dashboard',
    users: '/api/analytics/users',
    certificates: '/api/analytics/certificates',
    reports: '/api/analytics/reports'
  }
};

// Error Messages
export const ERROR_MESSAGES = {
  auth: {
    invalidCredentials: 'Invalid username or password',
    sessionExpired: 'Your session has expired. Please login again.',
    accessDenied: 'Access denied. Insufficient permissions.',
    accountLocked: 'Account locked due to multiple failed login attempts.'
  },
  file: {
    invalidType: 'Invalid file type. Please upload PDF, JPEG, or PNG files only.',
    tooLarge: 'File size exceeds 10MB limit.',
    uploadFailed: 'File upload failed. Please try again.',
    processingFailed: 'File processing failed. Please check the file and try again.'
  },
  form: {
    required: 'This field is required',
    invalidEmail: 'Please enter a valid email address',
    passwordTooShort: 'Password must be at least 8 characters long',
    passwordMismatch: 'Passwords do not match'
  },
  network: {
    offline: 'You are currently offline. Some features may not be available.',
    timeout: 'Request timed out. Please check your connection and try again.',
    serverError: 'Server error. Please try again later.'
  }
};

// Success Messages
export const SUCCESS_MESSAGES = {
  auth: {
    loginSuccess: 'Login successful!',
    logoutSuccess: 'Logged out successfully',
    passwordUpdated: 'Password updated successfully'
  },
  user: {
    created: 'User created successfully!',
    updated: 'User updated successfully!',
    deleted: 'User deleted successfully',
    suspended: 'User status updated successfully'
  },
  certificate: {
    uploaded: 'Certificate uploaded successfully!',
    verified: 'Certificate verified successfully!',
    deleted: 'Certificate deleted successfully'
  },
  report: {
    created: 'Suspicious report created successfully!',
    updated: 'Report updated successfully!',
    deleted: 'Report deleted successfully'
  },
  blacklist: {
    added: 'Entry added to blacklist successfully!',
    removed: 'Entry removed from blacklist successfully'
  }
};

// Demo Data
export const DEMO_CREDENTIALS = {
  admin: { username: 'admin', password: 'admin123' },
  teacher: { username: 'teacher', password: 'teacher123' },
  student: { username: 'student', password: 'student123' }
};

// Feature Flags (for future use)
export const FEATURE_FLAGS = {
  enableCameraCapture: true,
  enableBulkUpload: true,
  enableOfflineMode: false,
  enableMultilingual: false,
  enableAnalytics: true,
  enableNotifications: false,
  enableTwoFactorAuth: false,
  enableBlockchain: false,
  enableAIAnalysis: false
};

// Responsive Breakpoints
export const BREAKPOINTS = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px'
};

// Animation Presets
export const ANIMATIONS = {
  fadeIn: 'transition-opacity duration-200 ease-in-out',
  slideIn: 'transition-transform duration-200 ease-in-out',
  scaleIn: 'transition-transform duration-200 ease-in-out transform hover:scale-105',
  bounce: 'animate-bounce',
  pulse: 'animate-pulse',
  spin: 'animate-spin'
};

// Local Storage Keys
export const STORAGE_KEYS = {
  user: 'acadlex_user',
  theme: 'acadlex_theme',
  language: 'acadlex_language',
  preferences: 'acadlex_preferences',
  certificates: 'acadlex_certificates',
  reports: 'acadlex_reports'
};