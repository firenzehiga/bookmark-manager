// ============================================
// BOOKMARK CATEGORIES (Single Source of Truth)
// ============================================

import {
	BOOKMARK_CATEGORIES,
	type BookmarkCategory,
} from "@/types/bookmark";

export { BOOKMARK_CATEGORIES };

/**
 * Get category by ID
 */
export function getCategoryById(id: string): BookmarkCategory | undefined {
	return BOOKMARK_CATEGORIES.find((cat) => cat.id === id);
}

/**
 * Get category badge color class
 */
export function getCategoryColor(id: string): string {
	return getCategoryById(id)?.badgeClass || "bg-nb-surface-mid text-nb-fg";
}
