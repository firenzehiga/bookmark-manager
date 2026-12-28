// ============================================
// BOOKMARK SERVICE
// ============================================

import { supabase } from '@/lib/supabaseClient';
import type {
    Bookmark,
    CreateBookmarkDTO,
    UpdateBookmarkDTO
} from '@/types';

/**
 * Bookmark service for all bookmark-related API operations
 */
export const bookmarkService = {
    /**
     * Get all bookmarks for a specific user
     */
    async getUserBookmarks(userId: string): Promise<Bookmark[]> {
        const { data, error } = await supabase
            .from('bookmarks')
            .select('*')
            .eq('user_id', userId)
            .order('created_at', { ascending: false });

        if (error) throw error;
        return data || [];
    },

    /**
     * Get all public bookmarks
     */
    async getPublicBookmarks(): Promise<Bookmark[]> {
        const { data, error } = await supabase
            .from('bookmarks')
            .select('*')
            .eq('is_public', true)
            .order('created_at', { ascending: false });

        if (error) throw error;
        return data || [];
    },

    /**
     * Get a single bookmark by ID
     */
    async getBookmarkById(id: number, userId?: string): Promise<Bookmark> {
        let query = supabase
            .from('bookmarks')
            .select('*')
            .eq('id', id);

        if (userId) {
            query = query.eq('user_id', userId);
        }

        const { data, error } = await query.single();

        if (error) throw error;
        return data;
    },

    /**
     * Create a new bookmark
     */
    async createBookmark(bookmark: CreateBookmarkDTO): Promise<Bookmark> {
        const { data, error } = await supabase
            .from('bookmarks')
            .insert({
                ...bookmark,
                created_at: new Date().toISOString(),
            })
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    /**
     * Update an existing bookmark
     */
    async updateBookmark(
        id: number,
        updates: UpdateBookmarkDTO,
        userId: string
    ): Promise<Bookmark> {
        const { data, error } = await supabase
            .from('bookmarks')
            .update({
                ...updates,
                updated_at: new Date().toISOString(),
            })
            .eq('id', id)
            .eq('user_id', userId) // RLS enforcement
            .select()
            .single();

        if (error) throw error;
        return data;
    },

    /**
     * Delete a bookmark
     */
    async deleteBookmark(id: number, userId: string): Promise<void> {
        const { error } = await supabase
            .from('bookmarks')
            .delete()
            .eq('id', id)
            .eq('user_id', userId);

        if (error) throw error;
    },

    /**
     * Search bookmarks by query
     */
    async searchBookmarks(userId: string, query: string): Promise<Bookmark[]> {
        const { data, error } = await supabase
            .from('bookmarks')
            .select('*')
            .eq('user_id', userId)
            .or(`title.ilike.%${query}%,description.ilike.%${query}%,url.ilike.%${query}%`)
            .order('created_at', { ascending: false });

        if (error) throw error;
        return data || [];
    },

    /**
     * Get bookmarks by tag
     */
    async getBookmarksByTag(userId: string, tag: string): Promise<Bookmark[]> {
        const { data, error } = await supabase
            .from('bookmarks')
            .select('*')
            .eq('user_id', userId)
            .contains('tags', [tag])
            .order('created_at', { ascending: false });

        if (error) throw error;
        return data || [];
    },

    /**
     * Toggle bookmark public status
     */
    async togglePublic(id: number, userId: string): Promise<Bookmark> {
        // First get current status
        const bookmark = await this.getBookmarkById(id, userId);

        // Then update
        return this.updateBookmark(id, { is_public: !bookmark.is_public }, userId);
    },
};
