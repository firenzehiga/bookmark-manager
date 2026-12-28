// ============================================
// BOOKMARK QUERIES
// ============================================

import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/contexts/AuthContext';
import { bookmarkService } from '@/services/bookmark.service';
import { QUERY_CONFIG } from '@/lib/constants';

/**
 * Query keys for bookmarks
 * Centralized for consistency across the app
 */
export const bookmarkKeys = {
    all: ['bookmarks'] as const,
    lists: () => [...bookmarkKeys.all, 'list'] as const,
    list: (userId: string) => [...bookmarkKeys.lists(), userId] as const,
    public: () => [...bookmarkKeys.all, 'public'] as const,
    detail: (id: number) => [...bookmarkKeys.all, 'detail', id] as const,
    search: (userId: string, query: string) =>
        [...bookmarkKeys.all, 'search', userId, query] as const,
    byTag: (userId: string, tag: string) =>
        [...bookmarkKeys.all, 'tag', userId, tag] as const,
};

/**
 * Hook to fetch all bookmarks for the current user
 */
export function useBookmarks() {
    const { user } = useAuth();

    return useQuery({
        queryKey: bookmarkKeys.list(user?.id || ''),
        queryFn: () => bookmarkService.getUserBookmarks(user!.id),
        enabled: !!user,
        staleTime: QUERY_CONFIG.DEFAULT_STALE_TIME,
        gcTime: QUERY_CONFIG.DEFAULT_GC_TIME,
    });
}

/**
 * Hook to fetch public bookmarks
 */
export function usePublicBookmarks() {
    return useQuery({
        queryKey: bookmarkKeys.public(),
        queryFn: bookmarkService.getPublicBookmarks,
        staleTime: QUERY_CONFIG.DEFAULT_STALE_TIME,
        gcTime: QUERY_CONFIG.DEFAULT_GC_TIME,
    });
}

/**
 * Hook to fetch a single bookmark by ID
 */
export function useBookmark(id: number) {
    const { user } = useAuth();

    return useQuery({
        queryKey: bookmarkKeys.detail(id),
        queryFn: () => bookmarkService.getBookmarkById(id, user?.id),
        enabled: !!id,
        staleTime: QUERY_CONFIG.DEFAULT_STALE_TIME,
    });
}

/**
 * Hook to search bookmarks
 */
export function useSearchBookmarks(query: string) {
    const { user } = useAuth();

    return useQuery({
        queryKey: bookmarkKeys.search(user?.id || '', query),
        queryFn: () => bookmarkService.searchBookmarks(user!.id, query),
        enabled: !!user && query.length > 0,
        staleTime: 30 * 1000, // 30 seconds for search results
    });
}

/**
 * Hook to get bookmarks by tag
 */
export function useBookmarksByTag(tag: string) {
    const { user } = useAuth();

    return useQuery({
        queryKey: bookmarkKeys.byTag(user?.id || '', tag),
        queryFn: () => bookmarkService.getBookmarksByTag(user!.id, tag),
        enabled: !!user && !!tag,
        staleTime: QUERY_CONFIG.DEFAULT_STALE_TIME,
    });
}
