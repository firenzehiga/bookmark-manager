// ============================================
// HOOKS CENTRAL EXPORT
// ============================================

// Queries
export * from './queries/useBookmarks';

// Mutations
export * from './mutations/useBookmarkMutations';

// Utils hooks (existing)
export * from './useFavorites';

// Re-export for backward compatibility
export { useBookmarks, usePublicBookmarks } from './queries/useBookmarks';
export {
    useCreateBookmark,
    useUpdateBookmark,
    useDeleteBookmark,
    useToggleBookmarkPublic,
} from './mutations/useBookmarkMutations';
