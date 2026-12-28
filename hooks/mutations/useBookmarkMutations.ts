// ============================================
// BOOKMARK MUTATIONS
// ============================================

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/contexts/AuthContext';
import { bookmarkService } from '@/services/bookmark.service';
import { bookmarkKeys } from '@/hooks/queries/useBookmarks';
import toast from 'react-hot-toast';
import type { CreateBookmarkDTO, UpdateBookmarkDTO, Bookmark } from '@/types';

/**
 * Hook to create a new bookmark
 */
export function useCreateBookmark() {
    const queryClient = useQueryClient();
    const { user } = useAuth();

    return useMutation({
        mutationFn: (data: CreateBookmarkDTO) => bookmarkService.createBookmark(data),

        onSuccess: (newBookmark: Bookmark) => {
            // Optimistic update to cache
            queryClient.setQueryData(
                bookmarkKeys.list(user?.id || ''),
                (old: Bookmark[] = []) => [newBookmark, ...old]
            );

            // Invalidate public bookmarks if new bookmark is public
            if (newBookmark.is_public) {
                queryClient.invalidateQueries({ queryKey: bookmarkKeys.public() });
            }

            toast.success('🔖 Bookmark berhasil ditambahkan!');
        },

        onError: (error) => {
            console.error('Failed to create bookmark:', error);
            toast.error('❌ Gagal menambahkan bookmark');
        },
    });
}

/**
 * Hook to update an existing bookmark
 */
export function useUpdateBookmark() {
    const queryClient = useQueryClient();
    const { user } = useAuth();

    return useMutation({
        mutationFn: ({ id, updates }: { id: number; updates: UpdateBookmarkDTO }) =>
            bookmarkService.updateBookmark(id, updates, user!.id),

        onSuccess: (updatedBookmark: Bookmark) => {
            // Update bookmark in cache
            queryClient.setQueryData(
                bookmarkKeys.list(user?.id || ''),
                (old: Bookmark[] = []) =>
                    old.map(bookmark =>
                        bookmark.id === updatedBookmark.id ? updatedBookmark : bookmark
                    )
            );

            // Invalidate related queries
            queryClient.invalidateQueries({ queryKey: bookmarkKeys.detail(updatedBookmark.id) });
            queryClient.invalidateQueries({ queryKey: bookmarkKeys.public() });

            toast.success('✅ Bookmark berhasil diperbarui');
        },

        onError: (error: any) => {
            console.error('Failed to update bookmark:', error);
            const errMsg = error?.message || 'Unknown error';
            toast.error(`❌ Gagal memperbarui: ${errMsg}`);
        },
    });
}

/**
 * Hook to delete a bookmark
 */
export function useDeleteBookmark() {
    const queryClient = useQueryClient();
    const { user } = useAuth();

    return useMutation({
        mutationFn: (bookmarkId: number) =>
            bookmarkService.deleteBookmark(bookmarkId, user!.id),

        onMutate: async (bookmarkId: number) => {
            // Cancel outgoing refetches
            await queryClient.cancelQueries({ queryKey: bookmarkKeys.list(user?.id || '') });

            // Snapshot previous value
            const previousBookmarks = queryClient.getQueryData(bookmarkKeys.list(user?.id || ''));

            // Optimistically remove from cache
            queryClient.setQueryData(
                bookmarkKeys.list(user?.id || ''),
                (old: Bookmark[] = []) => old.filter(bookmark => bookmark.id !== bookmarkId)
            );

            return { previousBookmarks };
        },

        onError: (err, bookmarkId, context) => {
            // Rollback on error
            if (context?.previousBookmarks) {
                queryClient.setQueryData(
                    bookmarkKeys.list(user?.id || ''),
                    context.previousBookmarks
                );
            }
            toast.error('❌ Gagal menghapus bookmark');
        },

        onSuccess: () => {
            toast.success('🗑️ Bookmark berhasil dihapus');
        },

        onSettled: () => {
            // Always refetch after error or success
            queryClient.invalidateQueries({ queryKey: bookmarkKeys.list(user?.id || '') });
            queryClient.invalidateQueries({ queryKey: bookmarkKeys.public() });
        },
    });
}

/**
 * Hook to toggle bookmark public status
 */
export function useToggleBookmarkPublic() {
    const queryClient = useQueryClient();
    const { user } = useAuth();

    return useMutation({
        mutationFn: (bookmarkId: number) =>
            bookmarkService.togglePublic(bookmarkId, user!.id),

        onSuccess: (updatedBookmark: Bookmark) => {
            // Update in cache
            queryClient.setQueryData(
                bookmarkKeys.list(user?.id || ''),
                (old: Bookmark[] = []) =>
                    old.map(bookmark =>
                        bookmark.id === updatedBookmark.id ? updatedBookmark : bookmark
                    )
            );

            // Invalidate public bookmarks
            queryClient.invalidateQueries({ queryKey: bookmarkKeys.public() });

            const status = updatedBookmark.is_public ? 'public' : 'private';
            toast.success(`🔄 Bookmark sekarang ${status}`);
        },

        onError: () => {
            toast.error('❌ Gagal mengubah status');
        },
    });
}
