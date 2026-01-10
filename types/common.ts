// ============================================
// COMMON TYPES
// ============================================

/**
 * Loading state for async operations
 */
export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

/**
 * Generic select option
 */
export interface SelectOption<T = string> {
    value: T;
    label: string;
    icon?: string;
    color?: string;
    disabled?: boolean;
}

/**
 * Sort direction
 */
export type SortDirection = 'asc' | 'desc';

/**
 * User info (from auth)
 */
export interface User {
    id: string;
    email: string;
    name?: string;
    avatar?: string;
}

/**
 * Environment variables type
 */
export interface EnvConfig {
    NEXT_PUBLIC_SUPABASE_URL: string;
    NEXT_PUBLIC_SUPABASE_ANON_KEY: string;
    SUPABASE_SERVICE_ROLE_KEY?: string;
}
