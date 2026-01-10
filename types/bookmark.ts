// ============================================
// BOOKMARK TYPES
// ============================================

/**
 * Core Bookmark entity from database
 */
export interface Bookmark {
  id: number;
  title: string;
  url: string;
  description: string | null;
  tags: string[];
  is_public: boolean;
  user_id: string;
  created_at: string;
  updated_at?: string;
}

/**
 * Data Transfer Object for creating a new bookmark
 */
export interface CreateBookmarkDTO {
  title: string;
  url: string;
  description?: string;
  tags?: string[];
  is_public?: boolean;
  user_id: string;
}

/**
 * Data Transfer Object for updating an existing bookmark
 */
export interface UpdateBookmarkDTO extends Partial<Omit<CreateBookmarkDTO, 'user_id'>> { }

/**
 * Form data structure for bookmark forms (frontend)
 */
export interface BookmarkFormData {
  title: string;
  url: string;
  description: string;
  tags: string[];
  is_public: boolean;
}

/**
 * Bookmark category option
 */
export interface BookmarkCategory {
  id: string;
  label: string;
  icon: string;
  color: string;
}

// Legacy export for backward compatibility
export const BOOKMARK_CATEGORIES = [
  { id: 'ngoding', label: 'Ngoding', icon: '💻', color: 'bg-blue-500' },
  { id: 'meme', label: 'Meme', icon: '😂', color: 'bg-purple-500' },
  { id: 'shopping', label: 'Shopping', icon: '🛒', color: 'bg-orange-500' },
  { id: 'roblox', label: 'Roblox', icon: '😎', color: 'bg-emerald-500' },
  { id: 'education', label: 'Education', icon: '📚', color: 'bg-pink-500' },
  { id: 'gaming', label: 'Gaming', icon: '🎮', color: 'bg-rose-500' },
] as const;
