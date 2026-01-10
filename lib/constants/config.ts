// ============================================
// APPLICATION CONFIGURATION
// ============================================

/**
 * React Query default configuration
 */
export const QUERY_CONFIG = {
    DEFAULT_STALE_TIME: 5 * 60 * 1000, // 5 minutes
    DEFAULT_GC_TIME: 10 * 60 * 1000, // 10 minutes
    DEFAULT_RETRY: 3,
    DEFAULT_RETRY_DELAY: 1000,
} as const;

/**
 * Application metadata
 */
export const APP_CONFIG = {
    NAME: 'Bookmark Manager',
    DESCRIPTION: 'Simpan & kelola semua link penting Anda',
    VERSION: '1.0.0',
    AUTHOR: '@frenzehiga_',
} as const;

/**
 * Pagination defaults
 */
export const PAGINATION = {
    DEFAULT_PAGE_SIZE: 20,
    MAX_PAGE_SIZE: 100,
} as const;

/**
 * Validation rules
 */
export const VALIDATION = {
    MAX_TITLE_LENGTH: 200,
    MAX_DESCRIPTION_LENGTH: 1000,
    MAX_TAGS: 10,
    MIN_PASSWORD_LENGTH: 8,
} as const;
