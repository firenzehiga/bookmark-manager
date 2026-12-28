// ============================================
// APPLICATION CONSTANTS
// ============================================

/**
 * Application routes
 */
export const ROUTES = {
    HOME: '/',
    BOOKMARKS: '/bookmarks',
    ANALYTICS: '/analytics',
    IMPORT_EXPORT: '/import-export',
    TABLE: '/table',
} as const;

/**
 * API endpoints
 */
export const API_ENDPOINTS = {
    BOOKMARKS: '/api/bookmarks',
    EXTRACT_TITLE: '/api/extract-title',
    AUTH: '/api/auth',
} as const;

/**
 * Query keys for React Query
 */
export const QUERY_KEYS = {
    BOOKMARKS: 'bookmarks',
    PUBLIC_BOOKMARKS: 'public-bookmarks',
    ANALYTICS: 'analytics',
    USER: 'user',
} as const;

/**
 * Local storage keys
 */
export const STORAGE_KEYS = {
    AUTH_TOKEN: 'auth-token',
    USER_PREFERENCES: 'user-preferences',
    THEME: 'theme',
} as const;
