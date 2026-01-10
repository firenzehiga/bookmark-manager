// ============================================
// BOOKMARK CATEGORIES
// ============================================

import type { BookmarkCategory } from '@/types';

/**
 * Available bookmark categories
 */
export const BOOKMARK_CATEGORIES: readonly BookmarkCategory[] = [
    {
        id: 'ngoding',
        label: 'Ngoding',
        icon: '💻',
        color: 'bg-blue-500'
    },
    {
        id: 'meme',
        label: 'Meme',
        icon: '😂',
        color: 'bg-purple-500'
    },
    {
        id: 'shopping',
        label: 'Shopping',
        icon: '🛒',
        color: 'bg-orange-500'
    },
    {
        id: 'roblox',
        label: 'Roblox',
        icon: '😎',
        color: 'bg-emerald-500'
    },
    {
        id: 'education',
        label: 'Education',
        icon: '📚',
        color: 'bg-pink-500'
    },
    {
        id: 'gaming',
        label: 'Gaming',
        icon: '🎮',
        color: 'bg-rose-500'
    },
] as const;

/**
 * Get category by ID
 */
export function getCategoryById(id: string): BookmarkCategory | undefined {
    return BOOKMARK_CATEGORIES.find(cat => cat.id === id);
}

/**
 * Get category color class
 */
export function getCategoryColor(id: string): string {
    return getCategoryById(id)?.color || 'bg-gray-500';
}
