// ============================================
// API TYPES
// ============================================

/**
 * Generic API response wrapper
 */
export interface ApiResponse<T = unknown> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
}

/**
 * Paginated API response
 */
export interface PaginatedResponse<T> {
    data: T[];
    total: number;
    page: number;
    pageSize: number;
    hasMore: boolean;
}

/**
 * API Error response
 */
export interface ApiError {
    message: string;
    code?: string;
    details?: Record<string, unknown>;
    statusCode?: number;
}

/**
 * Query parameters for list endpoints
 */
export interface QueryParams {
    page?: number;
    pageSize?: number;
    search?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
}
